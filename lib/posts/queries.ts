import "server-only";
import { notFound } from "next/navigation";
import { getPost, listPosts } from "@/lib/data-store";
import type { Locale } from "@/lib/i18n/config";
import type { Post } from "@/lib/types";

export function postLocale(post: Post): Locale {
  return post.lang ?? "en";
}

export function isVisiblePost(post: Post, locale: Locale): boolean {
  return (
    postLocale(post) === locale &&
    (post.status === "published" || process.env.NODE_ENV !== "production")
  );
}
export async function listPublishedPosts(locale: Locale): Promise<Post[]> {
  const posts = await listPosts(true);
  return posts.filter((post) => postLocale(post) === locale);
}
export async function requirePost(slug: string, locale: Locale): Promise<Post> {
  const post = await getPost(slug);
  if (!post || !isVisiblePost(post, locale)) notFound();
  return post;
}
