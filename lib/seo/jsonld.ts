import type { Locale } from "@/lib/i18n/config";
import { localeHref } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Post } from "@/lib/types";
import { absoluteUrl, SITE_NAME, SITE_URL } from "./constants";

type Profile = {
  name: string;
  email: string;
  role: string;
  socials: { label: string; href: string }[];
};

type PersonEntity = {
  "@type": "Person";
  "@id": string;
  name: string;
  alternateName: string;
  url: string;
  email: string;
  jobTitle: string;
  description: string;
  address: { "@type": "PostalAddress"; addressLocality: string; addressCountry: string };
  sameAs: string[];
  knowsAbout: string[];
};

function personEntity(description: string, profile: Profile): PersonEntity {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Nguyen Duy Thai",
    alternateName: profile.name,
    url: SITE_URL,
    email: profile.email,
    jobTitle: profile.role,
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hanoi",
      addressCountry: "VN",
    },
    sameAs: profile.socials.map((s) => s.href),
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Microservices",
      "RabbitMQ",
      "Kafka",
      "PostgreSQL",
    ],
  };
}

export function buildHomeJsonLd(locale: Locale, description: string, profile: Profile) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description,
        inLanguage: locale,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}${localeHref("/blog", locale)}?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      personEntity(description, profile),
    ],
  };
}

export function buildBlogJsonLd(locale: Locale, dict: Dictionary, posts: Post[]) {
  const t = dict.blog;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}${localeHref("/blog", locale)}`,
    name: `${t.eyebrow} | duythaidev`,
    description: t.description,
    inLanguage: locale,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Nguyen Duy Thai",
      url: SITE_URL,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}${localeHref(`/blog/${post.slug}`, locale)}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
    })),
  };
}

export function buildPostJsonLd(
  locale: Locale,
  post: Post,
  postUrl: string,
  coverImage: string,
  breadcrumbLabels: { home: string; writing: string },
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.seoDescription || post.excerpt,
        url: postUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        inLanguage: locale,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        image: [
          {
            "@type": "ImageObject",
            url: coverImage,
            width: 1200,
            height: 630,
          },
        ],
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: post.authorName || "duythaidev",
          url: post.authorUrl || "https://github.com/duythaidev",
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/apple-icon.png"),
          },
        },
        isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog` },
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: breadcrumbLabels.home, item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbLabels.writing,
            item: `${SITE_URL}${localeHref("/blog", locale)}`,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  };
}
