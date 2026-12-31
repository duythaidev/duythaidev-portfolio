import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { LOCALES, localeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { intlLocale } from "@/lib/i18n/format";
import type { Post } from "@/lib/types";
import { absoluteUrl, OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./constants";

export function hreflangs(path: string): Record<string, string> {
  return Object.fromEntries(LOCALES.map((code) => [code, localeHref(path, code)]));
}

export function buildRootMetadata(locale: Locale): Metadata {
  const m = getDictionary(locale).meta;
  const canonical = localeHref("/", locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: m.title, template: m.titleTemplate },
    description: m.description,
    applicationName: SITE_NAME,
    authors: [{ name: "Nguyen Duy Thai", url: "https://github.com/duythaidev" }],
    creator: "Nguyen Duy Thai",
    publisher: SITE_NAME,
    keywords: [...m.keywords],
    alternates: { canonical, languages: { ...hreflangs("/"), "x-default": "/" } },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-light-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: "/apple-icon.png",
    },
    manifest: "/manifest.webmanifest",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: intlLocale(locale),
      url: canonical,
      siteName: SITE_NAME,
      title: m.title,
      description: m.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [OG_IMAGE.url],
    },
  };
}

export function buildBlogMetadata(locale: Locale, filtered: boolean): Metadata {
  const t = getDictionary(locale).blog;
  const canonical = localeHref("/blog", locale);
  return {
    title: t.eyebrow,
    description: t.description,
    alternates: { canonical, languages: { ...hreflangs("/blog"), "x-default": "/blog" } },
    robots: filtered
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: intlLocale(locale),
      url: canonical,
      siteName: SITE_NAME,
      title: `${t.eyebrow} | duythaidev`,
      description: t.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.eyebrow} | duythaidev`,
      description: t.description,
      images: [OG_IMAGE.url],
    },
  };
}

export function buildPostMetadata(locale: Locale, post: Post | null): Metadata {
  if (!post) {
    return {
      title: getDictionary(locale).blog.notFoundTitle,
      robots: { index: false, follow: true },
    };
  }
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || SITE_DESCRIPTION;
  const url = localeHref(`/blog/${post.slug}`, locale);
  const image = post.coverImage ? absoluteUrl(post.coverImage) : absoluteUrl(OG_IMAGE.url);
  const isPublished = post.status === "published";

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...hreflangs(`/blog/${post.slug}`),
        "x-default": `/blog/${post.slug}`,
      },
    },
    keywords: post.tags,
    authors: [
      {
        name: post.authorName || "duythaidev",
        url: post.authorUrl || "https://github.com/duythaidev",
      },
    ],
    robots: isPublished
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : { index: false, follow: false },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: intlLocale(locale),
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.authorName || "duythaidev"],
      section: post.category,
      tags: post.tags,
      images: post.coverImage
        ? [{ url: image, alt: post.title }]
        : [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
