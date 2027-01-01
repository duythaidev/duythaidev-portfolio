import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type React from "react";
import { BootLoader } from "@/components/portfolio/boot-loader";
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

const bootFlag =
  'try{if(sessionStorage.getItem("duythaidev:boot")==="1")document.documentElement.dataset.bootSeen="1"}catch{}';

export default async function LocaleLayout({ params, children }: Props) {
  const locale = requireLocale((await params).locale);
  return (
    <html lang={locale} className={`${jakarta.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootFlag }} />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <BootLoader locale={locale} />
        {children}
        <HoverSound />
        <Analytics />
      </body>
    </html>
  );
}
