"use client";

import { useState } from "react";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://duythaidev.com/blog/${slug}`;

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
        {copied ? "Copied" : "Copy link"}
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
