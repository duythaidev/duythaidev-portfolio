"use client";

import { ArrowUpRight } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { env } from "@/lib/env";
import type { Locale } from "@/lib/i18n/config";
import { localeHref } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function Footer({ locale }: { locale: Locale }) {
  const { profile } = getContent(locale);
  const t = getDictionary(locale).footer;
  const l = (path: string) => localeHref(path, locale);
  const [email, setEmail] = useState("");

  const columns = [
    {
      title: t.navigate,
      links: [
        { label: t.about, href: l("/#about") },
        { label: t.services, href: l("/#services") },
        { label: t.expertise, href: l("/#expertise") },
        { label: t.work, href: l("/#work") },
      ],
    },
    {
      title: t.elsewhere,
      links: [
        { label: t.github, href: env.GITHUB_URL },
        { label: t.linkedin, href: env.LINKEDIN_URL },
        { label: t.facebook, href: env.FACEBOOK_URL },
        { label: t.email, href: `mailto:${profile.email}` },
      ],
    },
    {
      title: t.details,
      links: [
        { label: t.hanoi, href: l("/#") },
        { label: t.gmt7, href: l("/#") },
        { label: t.available, href: l("/#contact") },
        { label: t.downloadCv, href: l("/#") },
      ],
    },
  ];

  const requestCv = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(t.cvSubject);
    const body = encodeURIComponent(t.cvBody(email));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer className="px-2 pb-2">
      <div className="panel bg-[#050505] px-6 py-12 text-white md:px-[3.25rem] md:py-14">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                className="size-6 text-[#d6fd70]"
                fill="none"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7.5" height="18" rx="3.75" fill="currentColor" />
                <rect
                  x="13.5"
                  y="3"
                  width="7.5"
                  height="18"
                  rx="3.75"
                  fill="currentColor"
                  opacity="0.45"
                />
              </svg>
              <span className="text-[17px] font-medium tracking-[-0.03em]">duythaidev</span>
            </div>

            <p className="mt-5 max-w-[22rem] text-[13.5px] leading-relaxed text-white/55">
              {t.blurb}
            </p>

            <form onSubmit={requestCv} className="mt-7 max-w-[22rem]">
              <label htmlFor="cv-email" className="mono-label mb-2 block text-white/40">
                {t.getCv}
              </label>
              <div className="flex items-center gap-2 rounded-full bg-white/8 p-1 pl-4">
                <input
                  id="cv-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.cvEmailPlaceholder}
                  className="h-9 min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/35"
                />
                <button
                  type="submit"
                  className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#d6fd70] pl-3.5 pr-1"
                >
                  <span className="mono-label text-[10px] text-[#050505]">{t.send}</span>
                  <span className="grid size-7 place-items-center rounded-full bg-[#050505]">
                    <ArrowUpRight className="size-3 text-[#d6fd70]" />
                  </span>
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mono-label text-white/35">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13px] text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-white/30">{t.stackLine}</p>
          <p className="mono-label text-white/30">© {new Date().getFullYear()} duythaidev</p>
        </div>
      </div>
    </footer>
  );
}
