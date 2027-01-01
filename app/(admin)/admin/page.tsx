"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { env } from "@/lib/env";
import { generateSlug } from "@/lib/slug";
import type { Post, PostLang, PostStatus } from "@/lib/types";

type Draft = {
  slug: string;
  lang: PostLang;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string;
  publishedAt: string;
  status: PostStatus;
  coverImage: string;
  authorName: string;
  authorUrl: string;
  seoTitle: string;
  seoDescription: string;
  pinned: boolean;
  relatedPostIds: string;
};

const empty: Draft = {
  slug: "",
  lang: "en",
  title: "",
  excerpt: "",
  body: "",
  category: "Field notes",
  tags: "",
  publishedAt: new Date().toISOString().slice(0, 10),
  status: "draft",
  coverImage: "",
  authorName: "duythaidev",
  authorUrl: env.GITHUB_URL,
  seoTitle: "",
  seoDescription: "",
  pinned: false,
  relatedPostIds: "",
};

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [input, setInput] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [draft, setDraft] = useState<Draft>(empty);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [importText, setImportText] = useState("");
  const [importBusy, setImportBusy] = useState(false);
  const [importResult, setImportResult] = useState<{
    total: number;
    saved: number;
    failed: number;
    items: { index: number; slug?: string; title?: string; ok: boolean; error?: string }[];
  } | null>(null);
  const [importError, setImportError] = useState("");
  const [coverBusy, setCoverBusy] = useState(false);

  const uploadCover = async (file: File) => {
    setError("");
    setNotice("");
    setCoverBusy(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "x-admin-token": token },
        body,
      });
      const data = (await res.json()) as { secureUrl?: string; error?: string };
      if (!res.ok || !data.secureUrl) throw new Error(data.error ?? "Không upload được ảnh.");
      setDraft((prev) => ({ ...prev, coverImage: data.secureUrl ?? "" }));
      setNotice("Đã upload ảnh bìa lên Cloudinary.");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Không upload được ảnh.");
    } finally {
      setCoverBusy(false);
    }
  };

  useEffect(() => {
    setToken(sessionStorage.getItem("admin-token") ?? "");
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch("/api/admin/posts", { headers: { "x-admin-token": token } })
      .then(async (res) => {
        if (!res.ok) throw new Error("Mã truy cập không đúng.");
        setPosts((await res.json()) as Post[]);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Không đọc được bài viết.");
        sessionStorage.removeItem("admin-token");
        setToken("");
      });
  }, [token]);

  const signIn = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem("admin-token", input);
    setToken(input);
    setError("");
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    const payload = {
      ...draft,
      tags: draft.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      relatedPostIds: draft.relatedPostIds
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      updatedAt: new Date().toISOString(),
    };
    try {
      const res = await fetch("/api/admin/posts", {
        method: "PUT",
        headers: { "content-type": "application/json", "x-admin-token": token },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as Post & { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Không lưu được bài.");
      setPosts((prev) => [data, ...prev.filter((p) => p.slug !== data.slug)]);
      setDraft(empty);
      setEditing(false);
      setNotice(`Đã lưu "${data.title}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không lưu được bài.");
    }
  };

  const remove = async (slug: string) => {
    setError("");
    try {
      const res = await fetch(`/api/admin/posts?slug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
        headers: { "x-admin-token": token },
      });
      if (!res.ok) throw new Error("Không xoá được bài.");
      setPosts((prev) => prev.filter((p) => p.slug !== slug));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không xoá được bài.");
    }
  };

  const importJson = async (e: React.FormEvent) => {
    e.preventDefault();
    setImportError("");
    setImportResult(null);
    let payload: unknown;
    try {
      payload = JSON.parse(importText);
    } catch {
      setImportError("JSON không hợp lệ. Kiểm tra lại dấu ngoặc và dấu phẩy.");
      return;
    }
    setImportBusy(true);
    try {
      const res = await fetch("/api/admin/posts/import", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-token": token },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        error?: string;
        total?: number;
        saved?: number;
        failed?: number;
        posts?: Post[];
        items?: { index: number; slug?: string; title?: string; ok: boolean; error?: string }[];
      };
      if (!res.ok) throw new Error(data.error ?? "Không import được bài.");
      setImportResult({
        total: data.total ?? 0,
        saved: data.saved ?? 0,
        failed: data.failed ?? 0,
        items: data.items ?? [],
      });
      const savedPosts = data.posts ?? [];
      if (savedPosts.length) {
        setPosts((prev) => {
          const bySlug = new Map(prev.map((p) => [p.slug, p]));
          for (const p of savedPosts) bySlug.set(p.slug, p);
          return [...bySlug.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
        });
        setImportText("");
      }
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Không import được bài.");
    } finally {
      setImportBusy(false);
    }
  };

  const loadImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setImportText(await file.text());
      setImportError("");
    } catch {
      setImportError("Không đọc được file.");
    }
    e.target.value = "";
  };

  if (!token) {
    return (
      <main className="min-h-screen bg-white pt-[76px]">
        <div className="shell section-y max-w-[28rem]">
          <p className="eyebrow">Admin</p>
          <h1 className="display mt-5 text-3xl">Writing desk</h1>
          <form onSubmit={signIn} className="mt-8 rounded-[28px] border border-[#efeff2] p-6">
            <label htmlFor="access-key" className="mono-label mb-2 block text-[#8a8a8a]">
              Access key
            </label>
            <input
              id="access-key"
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="current-password"
              className="h-11 w-full rounded-xl bg-[#f2f2f2] px-3.5 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
            />
            <button
              type="submit"
              className="mono-label mt-4 rounded-full bg-[#d6fd70] px-5 py-3 text-[#050505]"
            >
              Unlock
            </button>
          </form>
          {error && (
            <p role="alert" className="mt-4 text-[12px] text-[#ff3336]">
              {error}
            </p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-[76px]">
      <div className="shell section-y">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Admin</p>
            <h1 className="display mt-4 text-3xl">Writing desk</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/blog"
              className="mono-label text-[10px] text-[#8a8a8a] hover:text-[#050505]"
            >
              View site →
            </Link>
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("admin-token");
                setToken("");
              }}
              className="mono-label text-[10px] text-[#8a8a8a] hover:text-[#050505]"
            >
              Lock
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-6 text-[12px] text-[#ff3336]">
            {error}
          </p>
        )}
        {notice && <p className="mt-6 text-[12px] text-[#050505]">{notice}</p>}

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <form
            onSubmit={save}
            className="self-start rounded-[28px] border border-[#efeff2] p-6 md:p-8"
          >
            <p className="eyebrow">{editing ? "Edit post" : "New post"}</p>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {(
                [
                  ["slug", "Slug", "kafka-vs-rabbitmq"],
                  ["title", "Title", "Kafka vs RabbitMQ"],
                  ["category", "Category", "Deep dive"],
                  ["tags", "Tags (comma)", "kafka, saga"],
                  ["publishedAt", "Date", "2026-11-29"],
                ] as const
              ).map(([key, label, placeholder]) => (
                <div key={key}>
                  <label htmlFor={key} className="mono-label mb-1.5 block text-[#a0a0a0]">
                    {label}
                  </label>
                  <input
                    id={key}
                    required
                    value={draft[key]}
                    placeholder={placeholder}
                    onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                    className="h-11 w-full rounded-xl bg-[#f2f2f2] px-3.5 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="status" className="mono-label mb-1.5 block text-[#a0a0a0]">
                  Status
                </label>
                <select
                  id="status"
                  value={draft.status}
                  onChange={(e) => setDraft({ ...draft, status: e.target.value as PostStatus })}
                  className="h-11 w-full rounded-xl bg-[#f2f2f2] px-3.5 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
                >
                  <option value="draft">draft</option>
                  <option value="published">published</option>
                </select>
              </div>
              <div>
                <label htmlFor="lang" className="mono-label mb-1.5 block text-[#a0a0a0]">
                  Language
                </label>
                <select
                  id="lang"
                  value={draft.lang}
                  onChange={(e) => setDraft({ ...draft, lang: e.target.value as PostLang })}
                  className="h-11 w-full rounded-xl bg-[#f2f2f2] px-3.5 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
                >
                  <option value="en">English (/blog)</option>
                  <option value="vi">Tiếng Việt (/vi/blog)</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDraft({ ...draft, slug: generateSlug(draft.title) })}
              className="mono-label mt-2 rounded-full border border-[#efeff2] px-3 py-1.5 text-[10px] text-[#585858] hover:border-[#050505]"
            >
              Generate slug from title
            </button>
            <div className="mt-3.5">
              <label htmlFor="excerpt" className="mono-label mb-1.5 block text-[#a0a0a0]">
                Excerpt
              </label>
              <textarea
                id="excerpt"
                required
                rows={2}
                value={draft.excerpt}
                onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                className="w-full resize-none rounded-xl bg-[#f2f2f2] px-3.5 py-3 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
              />
            </div>
            <div className="mt-3.5">
              <label htmlFor="body" className="mono-label mb-1.5 block text-[#a0a0a0]">
                Body — cách đoạn bằng một dòng trống
              </label>
              <textarea
                id="body"
                required
                rows={10}
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                className="w-full resize-y rounded-xl bg-[#f2f2f2] px-3.5 py-3 text-[13.5px] leading-relaxed outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
              />
            </div>

            <div className="mt-6 border-t border-[#efeff2] pt-6">
              <p className="eyebrow">Presentation & SEO</p>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {(
                  [
                    ["coverImage", "Cover image URL", "https://…/cover.webp"],
                    ["authorName", "Author name", "duythaidev"],
                    ["authorUrl", "Author URL", env.GITHUB_URL],
                    ["seoTitle", "SEO title", "Để trống = dùng title"],
                    ["seoDescription", "SEO description", "Để trống = dùng excerpt"],
                    ["relatedPostIds", "Related slugs (comma)", "slug-khac, slug-nua"],
                  ] as const
                ).map(([key, label, placeholder]) => (
                  <div key={key} className={key === "seoDescription" ? "sm:col-span-2" : ""}>
                    <label htmlFor={key} className="mono-label mb-1.5 block text-[#a0a0a0]">
                      {label}
                    </label>
                    <input
                      id={key}
                      value={draft[key]}
                      placeholder={placeholder}
                      onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                      className="h-11 w-full rounded-xl bg-[#f2f2f2] px-3.5 text-[13.5px] outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
                    />
                    {key === "coverImage" && (
                      <div className="mt-2 flex items-center gap-3">
                        <label className="mono-label cursor-pointer rounded-full border border-[#efeff2] px-3 py-1.5 text-[10px] text-[#585858] hover:border-[#050505]">
                          {coverBusy ? "Đang upload…" : "Upload lên Cloudinary"}
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/avif"
                            disabled={coverBusy}
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void uploadCover(file);
                              e.target.value = "";
                            }}
                          />
                        </label>
                        {draft.coverImage && (
                          <img
                            src={draft.coverImage}
                            alt="Ảnh bìa"
                            className="h-9 w-16 rounded-md border border-[#efeff2] object-cover"
                          />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <label className="mt-4 flex items-center gap-2.5 text-[12px] text-[#585858]">
                <input
                  type="checkbox"
                  checked={draft.pinned}
                  onChange={(e) => setDraft({ ...draft, pinned: e.target.checked })}
                  className="size-4 accent-[#050505]"
                />
                Ghim bài lên đầu danh sách
              </label>

              <div className="mt-5 rounded-xl border border-[#efeff2] p-4">
                <p className="mono-label text-[9.5px] text-[#a0a0a0]">Google preview</p>
                <p className="mt-2 truncate text-[13px] text-[#1a0dab]">
                  {draft.seoTitle || draft.title || "Tiêu đề bài viết"}
                </p>
                <p className="text-[11px] text-[#006621]">
                  duythaidev.com/blog/{draft.slug || "slug"}
                </p>
                <p className="mt-1 line-clamp-2 text-[12px] text-[#545454]">
                  {draft.seoDescription || draft.excerpt || "Mô tả bài viết"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="submit"
                className="mono-label rounded-full bg-[#d6fd70] px-5 py-3 text-[#050505]"
              >
                {editing ? "Save changes" : "Create post"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft(empty);
                  setEditing(false);
                }}
                className="mono-label rounded-full border border-[#efeff2] px-5 py-3 text-[#585858]"
              >
                Reset
              </button>
            </div>
          </form>

          <div className="space-y-8">
            <form
              onSubmit={importJson}
              className="self-start rounded-[28px] border border-[#efeff2] p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">Import JSON</p>
                <label className="mono-label cursor-pointer rounded-full border border-[#efeff2] px-3 py-1.5 text-[10px] text-[#585858] hover:border-[#050505]">
                  Chọn file .json
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={loadImportFile}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-[#8a8a8a]">
                Dán một bài hoặc mảng bài. Thiếu trường sẽ lấy mặc định: status published, lang en,
                ngày hôm nay. Tối đa 100 bài mỗi lần.
              </p>
              <textarea
                rows={8}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder={
                  '[{"slug": "bai-moi", "title": "Tiêu đề", "excerpt": "...", "body": "...", "category": "Field notes", "tags": ["Next.js"], "lang": "vi"}]'
                }
                className="mt-4 w-full resize-y rounded-xl bg-[#f2f2f2] px-3.5 py-3 font-mono text-[12px] leading-relaxed outline-none focus:bg-white focus:ring-1 focus:ring-[#050505]"
              />
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="submit"
                  disabled={importBusy || !importText.trim()}
                  className="mono-label rounded-full bg-[#d6fd70] px-5 py-3 text-[#050505] disabled:opacity-50"
                >
                  {importBusy ? "Đang import…" : "Import bài"}
                </button>
                {importText && (
                  <button
                    type="button"
                    onClick={() => {
                      setImportText("");
                      setImportResult(null);
                      setImportError("");
                    }}
                    className="mono-label rounded-full border border-[#efeff2] px-5 py-3 text-[#585858]"
                  >
                    Xoá
                  </button>
                )}
              </div>

              {importError && (
                <p role="alert" className="mt-4 text-[12px] text-[#ff3336]">
                  {importError}
                </p>
              )}
              {importResult && (
                <div className="mt-5 border-t border-[#efeff2] pt-4">
                  <p className="mono-label text-[10px] text-[#050505]">
                    Đã lưu {importResult.saved} / {importResult.total} bài
                    {importResult.failed > 0 ? ` / ${importResult.failed} lỗi` : ""}
                  </p>
                  {importResult.items.some((it) => !it.ok) && (
                    <ul className="mt-3 space-y-1.5">
                      {importResult.items
                        .filter((it) => !it.ok)
                        .map((it) => (
                          <li
                            key={it.index}
                            className="text-[11.5px] leading-relaxed text-[#ff3336]"
                          >
                            Bài #{it.index + 1}
                            {it.slug ? ` (${it.slug})` : ""}: {it.error}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              )}
            </form>

            <div className="self-start rounded-[28px] border border-[#efeff2] p-6 md:p-8">
              <div className="flex items-center justify-between border-b border-[#efeff2] pb-4">
                <p className="eyebrow">All posts</p>
                <span className="mono-label text-[10px] text-[#a0a0a0]">
                  {String(posts.length).padStart(2, "0")}
                </span>
              </div>
              {posts.length === 0 && (
                <p className="py-8 text-[13px] text-[#8a8a8a]">Chưa có bài nào.</p>
              )}
              <ul className="divide-y divide-[#efeff2]">
                {posts.map((post) => (
                  <li key={post.slug} className="flex items-start gap-3 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] text-[#050505]">{post.title}</p>
                      <p className="mono-label mt-1 text-[9.5px] text-[#8a8a8a]">
                        {post.slug} / {post.lang ?? "en"} / {post.status}
                        {post.pinned ? " / pinned" : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft({
                          slug: post.slug,
                          lang: post.lang ?? "en",
                          title: post.title,
                          excerpt: post.excerpt,
                          body: post.body,
                          category: post.category,
                          tags: post.tags.join(", "),
                          publishedAt: post.publishedAt,
                          status: post.status,
                          coverImage: post.coverImage ?? "",
                          authorName: post.authorName ?? "",
                          authorUrl: post.authorUrl ?? "",
                          seoTitle: post.seoTitle ?? "",
                          seoDescription: post.seoDescription ?? "",
                          pinned: Boolean(post.pinned),
                          relatedPostIds: (post.relatedPostIds ?? []).join(", "),
                        });
                        setEditing(true);
                      }}
                      className="mono-label text-[10px] text-[#585858] hover:text-[#050505]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(post.slug)}
                      className="mono-label text-[10px] text-[#ff3336]"
                    >
                      Del
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
