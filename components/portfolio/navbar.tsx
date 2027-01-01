"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { env } from "@/lib/env";
import type { Locale } from "@/lib/i18n/config";
import { localeHref } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";

function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="3" width="7.5" height="18" rx="3.75" fill="currentColor" />
      <rect x="13.5" y="3" width="7.5" height="18" rx="3.75" fill="currentColor" opacity="0.42" />
    </svg>
  );
}

export function Navbar({
  solid = false,
  locale,
  email,
}: {
  solid?: boolean;
  locale: Locale;
  email: string;
}) {
  const t = getDictionary(locale).nav;
  const l = (path: string) => localeHref(path, locale);

  const primary = [
    { label: t.work, href: l("/#work") },
    { label: t.about, href: l("/#about") },
    { label: t.writing, href: l("/blog") },
  ];

  const more = [
    {
      title: t.sections,
      items: [
        { label: t.career, href: l("/#experience") },
        { label: t.stack, href: l("/#stack") },
        { label: t.testimonials, href: l("/#testimonials") },
      ],
    },
    {
      title: t.read,
      items: [
        { label: t.blog, href: l("/blog") },
        { label: t.studioNotes, href: "/admin" },
        { label: t.startProject, href: l("/#contact") },
      ],
    },
    {
      title: t.elsewhere,
      items: [
        { label: t.github, href: env.GITHUB_URL },
        { label: t.linkedin, href: env.LINKEDIN_URL },
        { label: t.email, href: `mailto:${email}` },
      ],
    },
  ];

  const [ddOpen, setDdOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const ddWrap = useRef<HTMLDivElement>(null);
  const ddPanel = useRef<HTMLDivElement>(null);
  const chevron = useRef<HTMLSpanElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);
  const line3 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel = ddPanel.current;
    if (!panel) return;
    gsap.killTweensOf(panel);
    if (ddOpen) {
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.5, ease: "power1.out" },
      );
    } else {
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.45,
        ease: "power1.out",
      });
    }
    gsap.to(chevron.current, {
      rotation: ddOpen ? 180 : 0,
      duration: 0.3,
      ease: ddOpen ? "power1.in" : "power1.out",
    });
  }, [ddOpen]);

  useEffect(() => {
    if (!ddOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!ddWrap.current?.contains(e.target as Node)) setDdOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDdOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [ddOpen]);

  useEffect(() => {
    const first = line1.current;
    const second = line2.current;
    const third = line3.current;
    const panel = menuPanel.current;
    if (!first || !second || !third) return;

    gsap.set(first, { y: 0, yPercent: -350 });
    gsap.set(third, { y: 0, yPercent: 350 });

    const tl = gsap.timeline({
      defaults: { duration: 0.25, ease: "power1.out" },
    });
    if (menuOpen) {
      if (panel) {
        gsap.fromTo(
          panel,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        );
      }
      tl.to([first, third], { yPercent: 0 })
        .set(second, { scaleX: 0 })
        .to(first, { rotation: -45 }, "<")
        .to(third, { rotation: 45 }, "<");
    } else {
      if (panel) {
        gsap.to(panel, {
          opacity: 0,
          y: -10,
          duration: 0.3,
          ease: "power2.in",
        });
      }
      tl.to([first, third], { rotation: 0 })
        .set(second, { scaleX: 1 })
        .to(first, { yPercent: -350 })
        .to(third, { yPercent: 350 }, "<");
    }
  }, [menuOpen]);

  return (
    <header className={cn("folio-nav", solid && "is-solid")}>
      <div className="folio-nav-inner">
        <a href={l("/#top")} data-nav-item className="folio-nav-logo" aria-label={t.homeAria}>
          <Mark className="size-6" />
          <span className="text-[17px] font-medium tracking-[-0.03em]">duythaidev</span>
        </a>

        <nav className="folio-nav-links" aria-label={t.primaryAria}>
          {primary.map((link) => (
            <a key={link.href} href={link.href} data-nav-item className="folio-nav-link">
              {link.label}
            </a>
          ))}

          <div className="folio-nav-dd" ref={ddWrap} onMouseLeave={() => setDdOpen(false)}>
            <button
              type="button"
              data-nav-item
              className="folio-nav-link"
              aria-expanded={ddOpen}
              aria-haspopup="true"
              onClick={() => setDdOpen((v) => !v)}
            >
              {t.more}
              <span className="folio-nav-chevron" ref={chevron} aria-hidden="true">
                <svg viewBox="0 0 10 6" width="9" height="6" fill="none">
                  <path
                    d="M1 1l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <div className="folio-nav-dd-panel" ref={ddPanel}>
              <div className="folio-nav-dd-content">
                {more.map((col) => (
                  <div key={col.title} className="folio-nav-dd-col">
                    <span className="folio-nav-dd-title">{col.title}</span>
                    {col.items.map((it) => (
                      <a
                        key={it.label}
                        href={it.href}
                        className="folio-nav-dd-link"
                        onClick={() => setDdOpen(false)}
                      >
                        {it.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="folio-nav-actions">
          <LanguageSwitcher locale={locale} ariaLabel={t.languageAria} />
          <a href={l("/#contact")} data-nav-item className="folio-nav-cta">
            {t.letsTalk}
          </a>

          <button
            type="button"
            className={cn("folio-menu-btn", menuOpen && "is-open")}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
          >
            <span className="folio-menu-lines">
              <span className="folio-menu-line is-first" ref={line1} />
              <span className="folio-menu-line is-second" ref={line2} />
              <span className="folio-menu-line is-third" ref={line3} />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="folio-nav-mobile" ref={menuPanel}>
          {primary.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="folio-nav-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={l("/#experience")}
            className="folio-nav-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {t.career}
          </a>
          <a
            href={l("/#contact")}
            className="folio-nav-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {t.contact}
          </a>
        </div>
      )}
    </header>
  );
}
