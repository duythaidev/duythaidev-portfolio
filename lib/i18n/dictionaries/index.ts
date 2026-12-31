import type { Locale } from "@/lib/i18n/config";
import { en } from "./en";
import { vi } from "./vi";

const dictionaries: Record<Locale, typeof en> = { en, vi };

export function getDictionary(locale: Locale): typeof en {
  return dictionaries[locale];
}

export type { Dictionary } from "./en";
