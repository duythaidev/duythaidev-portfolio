import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
export function parseLocale(value: string): Locale | null {
  return isLocale(value) ? value : null;
}
export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}
