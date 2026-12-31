import { promises as fs } from "node:fs";
import path from "node:path";
import { type Client, createClient, type Row } from "@libsql/client";
import type { ContactMessage, GuestbookEntry, Post } from "./types";

type Collection = "contact" | "guestbook" | "posts";

const FILES: Record<Collection, string> = {
  contact: "contact.json",
  guestbook: "guestbook.json",
  posts: "posts.json",
};

const DATA_DIR = path.join(process.cwd(), ".data");
const API_URL = (process.env.DATA_API_URL ?? "").replace(/\/$/, "");
const API_TOKEN = process.env.DATA_API_TOKEN ?? "";

export class StoreError extends Error {
  constructor(
    message: string,
    readonly status = 500,
  ) {
    super(message);
    this.name = "StoreError";
  }
}

export function newId(): string {
  return (
    globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

let client: Client | null = null;
let schemaReady: Promise<void> | null = null;

function getClient(): Client | null {
  const url = process.env.TURSO_DATABASE_URL;
  const token = process.env.TURSO_AUTH_TOKEN;
  if (!url || !token) return null;
  if (!client) client = createClient({ url, authToken: token });
  return client;
}

function ensureSchema(c: Client): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await c.batch([
        `CREATE TABLE IF NOT EXISTS contact (
           id TEXT PRIMARY KEY,
           name TEXT NOT NULL,
           email TEXT NOT NULL,
           message TEXT NOT NULL,
           created_at TEXT NOT NULL
         )`,
        `CREATE TABLE IF NOT EXISTS guestbook (
           id TEXT PRIMARY KEY,
           name TEXT NOT NULL,
           message TEXT NOT NULL,
           created_at TEXT NOT NULL
         )`,
        `CREATE TABLE IF NOT EXISTS posts (
           slug TEXT PRIMARY KEY,
           title TEXT NOT NULL,
           excerpt TEXT NOT NULL,
           body TEXT NOT NULL,
           category TEXT NOT NULL,
           tags TEXT NOT NULL,
           published_at TEXT NOT NULL,
           status TEXT NOT NULL,
           updated_at TEXT NOT NULL
         )`,
      ]);

      const migrations = [
        "ALTER TABLE posts ADD COLUMN cover_image TEXT NOT NULL DEFAULT ''",
        "ALTER TABLE posts ADD COLUMN author_name TEXT NOT NULL DEFAULT ''",
        "ALTER TABLE posts ADD COLUMN author_url TEXT NOT NULL DEFAULT ''",
        "ALTER TABLE posts ADD COLUMN seo_title TEXT NOT NULL DEFAULT ''",
        "ALTER TABLE posts ADD COLUMN seo_description TEXT NOT NULL DEFAULT ''",
        "ALTER TABLE posts ADD COLUMN pinned INTEGER NOT NULL DEFAULT 0",
        "ALTER TABLE posts ADD COLUMN related_post_ids TEXT NOT NULL DEFAULT '[]'",
        "ALTER TABLE posts ADD COLUMN lang TEXT NOT NULL DEFAULT 'en'",
      ];
      for (const sql of migrations) {
        try {
          await c.execute(sql);
        } catch (error) {
          if (!/duplicate column/i.test(String(error))) throw error;
        }
      }
    })().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  return schemaReady;
}

const str = (row: Row, key: string) => String(row[key] ?? "");

function rowToContact(row: Row): ContactMessage {
  return {
    id: str(row, "id"),
    name: str(row, "name"),
    email: str(row, "email"),
    message: str(row, "message"),
    createdAt: str(row, "created_at"),
  };
}

function rowToGuestbook(row: Row): GuestbookEntry {
  return {
    id: str(row, "id"),
    name: str(row, "name"),
    message: str(row, "message"),
    createdAt: str(row, "created_at"),
  };
}

function rowToPost(row: Row): Post {
  let tags: string[] = [];
  try {
    const parsed: unknown = JSON.parse(str(row, "tags"));
    if (Array.isArray(parsed)) tags = parsed.map(String);
  } catch {
    tags = [];
  }
  let relatedPostIds: string[] = [];
  try {
    const parsed: unknown = JSON.parse(str(row, "related_post_ids") || "[]");
    if (Array.isArray(parsed)) relatedPostIds = parsed.map(String);
  } catch {
    relatedPostIds = [];
  }
  return {
    slug: str(row, "slug"),
    lang: (str(row, "lang") || "en") as Post["lang"],
    title: str(row, "title"),
    excerpt: str(row, "excerpt"),
    body: str(row, "body"),
    category: str(row, "category"),
    tags,
    publishedAt: str(row, "published_at"),
    status: str(row, "status") as Post["status"],
    updatedAt: str(row, "updated_at"),
    coverImage: str(row, "cover_image"),
    authorName: str(row, "author_name"),
    authorUrl: str(row, "author_url"),
    seoTitle: str(row, "seo_title"),
    seoDescription: str(row, "seo_description"),
    pinned: Number(row["pinned"] ?? 0) === 1,
    relatedPostIds,
  };
}

const POST_COLUMNS =
  "slug, lang, title, excerpt, body, category, tags, published_at, status, updated_at, cover_image, author_name, author_url, seo_title, seo_description, pinned, related_post_ids";

async function tursoFailure(action: () => Promise<void>): Promise<void> {
  try {
    await action();
  } catch {
    throw new StoreError("Không ghi được dữ liệu Turso. Kiểm tra TURSO_* env.", 502);
  }
}

let queue: Promise<unknown> = Promise.resolve();

function serialize<T>(job: () => Promise<T>): Promise<T> {
  const next = queue.then(job, job);
  queue = next.catch(() => undefined);
  return next;
}

async function readFileJson<T>(collection: Collection): Promise<T[]> {
  const file = path.join(DATA_DIR, FILES[collection]);
  try {
    const raw = await fs.readFile(file, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw new StoreError("Không đọc được dữ liệu local.", 500);
  }
}

async function writeFileJson<T>(collection: Collection, rows: T[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, FILES[collection]);
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(rows, null, 2), "utf8");
  await fs.rename(tmp, file);
}

async function appendFile<T extends { id: string }>(collection: Collection, row: T): Promise<T> {
  return serialize(async () => {
    const rows = await readFileJson<T>(collection);
    rows.push(row);
    await writeFileJson(collection, rows);
    return row;
  });
}

function headers(): HeadersInit {
  const h: Record<string, string> = { "content-type": "application/json" };
  if (API_TOKEN) h.authorization = `Bearer ${API_TOKEN}`;
  return h;
}

async function http<T>(pathname: string, init?: RequestInit): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${pathname}`, {
      ...init,
      headers: headers(),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch {
    throw new StoreError("Không kết nối được kho dữ liệu. Kiểm tra DATA_API_URL.", 502);
  }
}

export function isRemoteStore(): boolean {
  return Boolean(getClient()) || Boolean(API_URL);
}

export async function listContact(): Promise<ContactMessage[]> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    const rs = await c.execute(
      "SELECT id, name, email, message, created_at FROM contact ORDER BY created_at DESC",
    );
    return rs.rows.map(rowToContact);
  }
  if (API_URL) return http<ContactMessage[]>("/contact");
  return readFileJson<ContactMessage>("contact");
}

export async function addContact(row: ContactMessage): Promise<ContactMessage> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    await tursoFailure(async function insertContact() {
      await c.execute({
        sql: "INSERT INTO contact (id, name, email, message, created_at) VALUES (?, ?, ?, ?, ?)",
        args: [row.id, row.name, row.email, row.message, row.createdAt],
      });
    });
    return row;
  }
  if (API_URL)
    return http<ContactMessage>("/contact", { method: "POST", body: JSON.stringify(row) });
  return appendFile("contact", row);
}

export async function listGuestbook(): Promise<GuestbookEntry[]> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    const rs = await c.execute(
      "SELECT id, name, message, created_at FROM guestbook ORDER BY created_at DESC LIMIT 40",
    );
    return rs.rows.map(rowToGuestbook);
  }
  if (API_URL) return http<GuestbookEntry[]>("/guestbook");
  return readFileJson<GuestbookEntry>("guestbook");
}

export async function addGuestbook(row: GuestbookEntry): Promise<GuestbookEntry> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    await tursoFailure(async function insertGuestbook() {
      await c.execute({
        sql: "INSERT INTO guestbook (id, name, message, created_at) VALUES (?, ?, ?, ?)",
        args: [row.id, row.name, row.message, row.createdAt],
      });
    });
    return row;
  }
  if (API_URL)
    return http<GuestbookEntry>("/guestbook", { method: "POST", body: JSON.stringify(row) });
  return appendFile("guestbook", row);
}

export async function listPosts(onlyPublished = true): Promise<Post[]> {
  const c = getClient();
  let rows: Post[];
  if (c) {
    await ensureSchema(c);
    const rs = await c.execute(
      `SELECT ${POST_COLUMNS} FROM posts ORDER BY pinned DESC, published_at DESC`,
    );
    rows = rs.rows.map(rowToPost);
  } else if (API_URL) {
    rows = await http<Post[]>("/posts");
  } else {
    rows = await readFileJson<Post>("posts");
  }
  const visible = onlyPublished ? rows.filter((p) => p.status === "published") : rows;
  return visible.sort(
    (a, b) =>
      Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) ||
      b.publishedAt.localeCompare(a.publishedAt),
  );
}

export async function getPost(slug: string): Promise<Post | null> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    const rs = await c.execute({
      sql: `SELECT ${POST_COLUMNS} FROM posts WHERE slug = ?`,
      args: [slug],
    });
    return rs.rows.length ? rowToPost(rs.rows[0]) : null;
  }
  const rows = await listPosts(false);
  return rows.find((p) => p.slug === slug) ?? null;
}

export async function savePost(post: Post): Promise<Post> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    await tursoFailure(async function upsertPost() {
      await c.execute({
        sql: `INSERT INTO posts (
                slug, lang, title, excerpt, body, category, tags, published_at, status, updated_at,
                cover_image, author_name, author_url, seo_title, seo_description, pinned, related_post_ids
              )
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
              ON CONFLICT(slug) DO UPDATE SET
                lang = excluded.lang,
                title = excluded.title,
                excerpt = excluded.excerpt,
                body = excluded.body,
                category = excluded.category,
                tags = excluded.tags,
                published_at = excluded.published_at,
                status = excluded.status,
                updated_at = excluded.updated_at,
                cover_image = excluded.cover_image,
                author_name = excluded.author_name,
                author_url = excluded.author_url,
                seo_title = excluded.seo_title,
                seo_description = excluded.seo_description,
                pinned = excluded.pinned,
                related_post_ids = excluded.related_post_ids`,
        args: [
          post.slug,
          post.lang ?? "en",
          post.title,
          post.excerpt,
          post.body,
          post.category,
          JSON.stringify(post.tags),
          post.publishedAt,
          post.status,
          post.updatedAt,
          post.coverImage ?? "",
          post.authorName ?? "",
          post.authorUrl ?? "",
          post.seoTitle ?? "",
          post.seoDescription ?? "",
          post.pinned ? 1 : 0,
          JSON.stringify(post.relatedPostIds ?? []),
        ],
      });
    });
    return post;
  }
  if (API_URL) {
    return http<Post>(`/posts/${encodeURIComponent(post.slug)}`, {
      method: "PUT",
      body: JSON.stringify(post),
    });
  }
  return serialize(async () => {
    const rows = await readFileJson<Post>("posts");
    const i = rows.findIndex((p) => p.slug === post.slug);
    if (i >= 0) rows[i] = post;
    else rows.push(post);
    await writeFileJson("posts", rows);
    return post;
  });
}

export async function deletePost(slug: string): Promise<void> {
  const c = getClient();
  if (c) {
    await ensureSchema(c);
    await tursoFailure(async function deletePostRow() {
      await c.execute({ sql: "DELETE FROM posts WHERE slug = ?", args: [slug] });
    });
    return;
  }
  if (API_URL) {
    await http(`/posts/${encodeURIComponent(slug)}`, { method: "DELETE" });
    return;
  }
  await serialize(async () => {
    const rows = await readFileJson<Post>("posts");
    await writeFileJson(
      "posts",
      rows.filter((p) => p.slug !== slug),
    );
  });
}
