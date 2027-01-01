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

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function optimizeCoverUrl(coverImage?: string): string {
  if (!coverImage) return absoluteUrl(OG_IMAGE.url);
  const url = absoluteUrl(coverImage);
  if (!url.includes("res.cloudinary.com") || !url.includes("/image/upload/")) return url;
  if (url.includes("f_auto,")) return url;
  return url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1200,h_630,c_fill/");
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
