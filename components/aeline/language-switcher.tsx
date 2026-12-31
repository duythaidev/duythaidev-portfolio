"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { DEFAULT_LOCALE, stripLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ locale, ariaLabel }: { locale: Locale; ariaLabel: string }) {
  const pathname = usePathname() || "/";
  const raw = stripLocale(pathname);
  const base = raw === "/en" ? "/" : raw.startsWith("/en/") ? raw.slice(3) : raw;

  const hrefFor = (target: Locale) => {
    const path = target === DEFAULT_LOCALE ? base : base === "/" ? "/vi" : `/vi${base}`;
    return path;
  };

  return (
    <div className="aeline-lang-switch" role="group" aria-label={ariaLabel}>
      {(["en", "vi"] as const).map((code) => (
        <a
          key={code}
          href={hrefFor(code)}
          data-nav-item
          aria-current={locale === code ? "true" : undefined}
          className={cn("aeline-lang-opt", locale === code && "is-active")}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
