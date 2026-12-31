import * as enContent from "@/data/portfolio";
import * as viContent from "@/data/portfolio.vi";
import type { Locale } from "@/lib/i18n/config";

export type PortfolioContent = typeof enContent;

const content: Record<Locale, PortfolioContent> = {
  en: enContent,
  vi: viContent as PortfolioContent,
};

export function getContent(locale: Locale): PortfolioContent {
  return content[locale];
}
