import { NextResponse } from "next/server";
import { StoreError, savePost } from "@/lib/data-store";
import { postSchema } from "@/lib/post-schema";
import type { Post } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  return request.headers.get("x-admin-token") === expected;
}

function deny(): NextResponse {
  return NextResponse.json({ error: "Mã truy cập không đúng." }, { status: 401 });
}

type ImportItem = {
  index: number;
  slug?: string;
  title?: string;
  ok: boolean;
  error?: string;
};

const MAX_POSTS = 100;

export async function POST(request: Request) {
  if (!authorized(request)) return deny();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON không hợp lệ." }, { status: 400 });
  }

  let rawList: unknown[];
  let defaultLang: "en" | "vi" = "en";
  let defaultStatus: "draft" | "published" = "published";

  if (Array.isArray(body)) {
    rawList = body;
  } else if (body && typeof body === "object") {
    const obj = body as Record<string, unknown>;
    if (Array.isArray(obj.posts)) rawList = obj.posts;
    else rawList = [obj];
    if (obj.lang === "en" || obj.lang === "vi") defaultLang = obj.lang;
    if (obj.status === "draft" || obj.status === "published") defaultStatus = obj.status;
  } else {
    return NextResponse.json({ error: "JSON phải là một bài hoặc một mảng bài." }, { status: 400 });
  }

  if (rawList.length === 0) {
    return NextResponse.json({ error: "Không có bài nào để import." }, { status: 400 });
  }
  if (rawList.length > MAX_POSTS) {
    return NextResponse.json({ error: `Tối đa ${MAX_POSTS} bài mỗi lần import.` }, { status: 400 });
  }

  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  const saved: Post[] = [];
  const items: ImportItem[] = [];

  for (let i = 0; i < rawList.length; i++) {
    const raw = rawList[i];
    const label = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
    const slug = typeof label.slug === "string" ? label.slug : undefined;
    const title = typeof label.title === "string" ? label.title : undefined;

    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      items.push({ index: i, slug, title, ok: false, error: "Mỗi bài phải là một object." });
      continue;
    }

    const tags = Array.isArray(label.tags)
      ? label.tags.map(String)
      : typeof label.tags === "string"
        ? label.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];
    const relatedPostIds = Array.isArray(label.relatedPostIds)
      ? label.relatedPostIds.map(String)
      : typeof label.relatedPostIds === "string"
        ? label.relatedPostIds
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

    const normalized = {
      ...label,
      tags,
      relatedPostIds,
      lang: label.lang ?? defaultLang,
      status: label.status ?? defaultStatus,
      publishedAt: label.publishedAt ?? today,
      updatedAt: label.updatedAt ?? now,
    };

    const parsed = postSchema.safeParse(normalized);
    if (!parsed.success) {
      items.push({
        index: i,
        slug,
        title,
        ok: false,
        error: parsed.error.issues
          .map((issue) => `${issue.path.join(".") || "bài"}: ${issue.message}`)
          .join(" / "),
      });
      continue;
    }

    try {
      const post = await savePost(parsed.data);
      saved.push(post);
      items.push({ index: i, slug: post.slug, title: post.title, ok: true });
    } catch (error) {
      const message =
        error instanceof StoreError
          ? error.message
          : error instanceof Error
            ? error.message
            : "Không lưu được bài.";
      items.push({ index: i, slug, title, ok: false, error: message });
    }
  }

  return NextResponse.json({
    total: rawList.length,
    saved: saved.length,
    failed: items.length - saved.length,
    posts: saved,
    items,
  });
}
