import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type React from "react";
import { HoverSound } from "@/components/portfolio/hover-sound";
import { LOCALES } from "@/lib/i18n/config";
import { requireLocale } from "@/lib/i18n/guards";
import { buildRootMetadata } from "@/lib/seo";
import "swiper/css";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

type Props = { params: Promise<{ locale: string }>; children: React.ReactNode };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  return buildRootMetadata(locale);
}

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "light",
};

export default async function LocaleLayout({ params, children }: Props) {
  const locale = requireLocale((await params).locale);
  return (
    <html lang={locale} className={`${jakarta.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <HoverSound />
        <Analytics />
      </body>
    </html>
  );
}
