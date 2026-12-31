import type { Locale } from "./config";

const INTL_LOCALE: Record<Locale, string> = {
  en: "en-US",
  vi: "vi-VN",
};

// Hoist Intl instances to module scope; constructing them per render is expensive.
const DATE_FORMATTERS: Record<Locale, Intl.DateTimeFormat> = {
  en: Intl.DateTimeFormat("en-US", { day: "2-digit", month: "short", year: "numeric" }),
  vi: Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "short", year: "numeric" }),
};

export function formatDate(iso: string, locale: Locale): string {
  return DATE_FORMATTERS[locale].format(new Date(iso));
}

export function intlLocale(locale: Locale): string {
  return INTL_LOCALE[locale];
}
