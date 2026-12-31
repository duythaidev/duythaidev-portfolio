export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://duythaidev.com").replace(
  /\/$/,
  "",
);

export const SITE_NAME = "duythaidev";

export const SITE_TITLE = "duythaidev | Full-stack Developer";

export const SITE_DESCRIPTION =
  "Full-stack developer building products where design meets engineering, from airline distribution to SAT prep platforms.";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "duythaidev, full-stack developer",
};

export const SITE_KEYWORDS = [
  "duythaidev",
  "Nguyen Duy Thai",
  "full-stack developer",
  "Next.js developer",
  "React developer",
  "Java Spring Boot",
  "microservices",
  "distributed systems",
  "Vietnam developer",
];

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
