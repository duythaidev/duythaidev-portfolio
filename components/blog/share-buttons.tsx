"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { localeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SITE_URL } from "@/lib/seo";

export function ShareButtons({
  title,
  slug,
  locale,
}: {
  title: string;
  slug: string;
  locale: Locale;
}) {
  const t = getDictionary(locale).post;
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}${localeHref(`/blog/${slug}`, locale)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copy}
        className="mono-label rounded-full border border-[#efeff2] px-3.5 py-2 text-[9.5px] text-[#585858] hover:border-[#050505]"
      >
        {copied ? t.copied : t.copyLink}
      </button>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noreferrer"
        className="mono-label rounded-full border border-[#efeff2] px-3.5 py-2 text-[9.5px] text-[#585858] hover:border-[#050505]"
      >
        X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noreferrer"
        className="mono-label rounded-full border border-[#efeff2] px-3.5 py-2 text-[9.5px] text-[#585858] hover:border-[#050505]"
      >
        LinkedIn
      </a>
    </div>
  );
}
