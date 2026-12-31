import type { Locale } from "./config";

const INTL_LOCALE: Record<Locale, string> = {
  en: "en-US",
  vi: "vi-VN",
};

export function intlLocale(locale: Locale): string {
  return INTL_LOCALE[locale];
}
