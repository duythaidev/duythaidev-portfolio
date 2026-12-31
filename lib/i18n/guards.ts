import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

/** For generateMetadata: return null instead of throwing 404. */
export function parseLocale(value: string): Locale | null {
  return isLocale(value) ? value : null;
}

/** For pages and layouts: narrow the raw route param or 404. */
export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
