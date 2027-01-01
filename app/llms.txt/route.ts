import { listPosts } from "@/lib/data-store";
import { localeHref } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  let posts: Awaited<ReturnType<typeof listPosts>> = [];
  try {
    posts = await listPosts(true);
  } catch {
    posts = [];
  }

  const lines = [
    "# duythaidev",
    "",
    "> Full-stack developer building products from frontend to distributed back-end systems.",
    "",
    "## Key pages",
    `- English home: ${SITE_URL}/`,
    `- Vietnamese home: ${SITE_URL}/vi`,
    `- Blog (English): ${SITE_URL}/blog`,
    `- Blog (Vietnamese): ${SITE_URL}/vi/blog`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
    "## About",
    "Nguyen Duy Thai (duythaidev). Full-stack developer working with Next.js, TypeScript, Java Spring Boot, RabbitMQ, Kafka, and PostgreSQL. Experience in airline distribution and SAT prep platforms. Writes about distributed systems, choreography sagas, and systems programming languages.",
    "",
    "## Articles",
  ];

  for (const post of posts) {
    lines.push(`- [${post.title}](${SITE_URL}${localeHref(`/blog/${post.slug}`, post.lang)})`);
  }

  lines.push("", "## Contact", `- GitHub: ${"https://github.com/duythaidev"}`, "");

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
