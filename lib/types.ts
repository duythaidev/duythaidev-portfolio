export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

export type GuestbookEntry = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

export type PostStatus = "draft" | "published";
export type PostLang = "en" | "vi";

export type Post = {
  slug: string;
  lang: PostLang;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[];
  publishedAt: string;
  status: PostStatus;
  updatedAt: string;

  coverImage?: string;
  authorName?: string;
  authorUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  pinned?: boolean;
  relatedPostIds?: string[];
  translationGroup?: string;
};
