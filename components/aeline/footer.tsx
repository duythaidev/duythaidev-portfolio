"use client";

import type React from "react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";

const columns = [
  {
    title: "Navigate",
    links: [
      { label: "About", href: "/#about" },
      { label: "Services", href: "/#services" },
      { label: "Expertise", href: "/#expertise" },
      { label: "Work", href: "/#work" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/duythaidev" },
      { label: "LinkedIn", href: "https://linkedin.com/in/duythaidev" },
      { label: "Facebook", href: "https://facebook.com/duythaidev" },
      { label: "Email", href: `mailto:${profile.email}` },
    ],
  },
  {
    title: "Details",
    links: [
      { label: "Hanoi, Vietnam", href: "/#" },
      { label: "GMT+7", href: "/#" },
      { label: "Available for work", href: "/#contact" },
      { label: "Download CV", href: "/#" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");

  const requestCv = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("CV request");
    const body = encodeURIComponent(`Hi Thai, please send the CV to ${email}.`);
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
              <span className="text-[17px] font-medium tracking-[-0.03em]">
                duythaidev
              </span>
            </div>

            <p className="mt-5 max-w-[22rem] text-[13.5px] leading-relaxed text-white/55">
              Full-stack developer. Building products where design meets
              engineering, and keeping them fast after launch.
            </p>

            <form onSubmit={requestCv} className="mt-7 max-w-[22rem]">
              <label
                htmlFor="cv-email"
                className="mono-label mb-2 block text-white/40"
              >
                Get the CV
              </label>
              <div className="flex items-center gap-2 rounded-full bg-white/8 p-1 pl-4">
                <input
                  id="cv-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-9 min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-white/35"
                />
                <button
                  type="submit"
                  className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#d6fd70] pl-3.5 pr-1"
                >
                  <span className="mono-label text-[10px] text-[#050505]">
                    Send
                  </span>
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
          <p className="mono-label text-white/30">
            Next.js / TypeScript / Tailwind
          </p>
          <p className="mono-label text-white/30">
            © {new Date().getFullYear()} duythaidev
          </p>
        </div>
      </div>
    </footer>
  );
}
