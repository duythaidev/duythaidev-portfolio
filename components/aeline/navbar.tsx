"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const primary = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/blog" },
];

const more = [
  {
    title: "Sections",
    items: [
      { label: "Career", href: "/#experience" },
      { label: "Stack", href: "/#stack" },
      { label: "Testimonials", href: "/#testimonials" },
    ],
  },
  {
    title: "Read",
    items: [
      { label: "Blog", href: "/blog" },
      { label: "Studio notes", href: "/admin" },
      { label: "Start a project", href: "/#contact" },
    ],
  },
  {
    title: "Elsewhere",
    items: [
      { label: "GitHub", href: "https://github.com/duythaidev" },
      { label: "LinkedIn", href: "https://linkedin.com/in/duythaidev" },
      { label: "Email", href: "mailto:contact@duythaidev.com" },
    ],
  },
];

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
      <rect
        x="13.5"
        y="3"
        width="7.5"
        height="18"
        rx="3.75"
        fill="currentColor"
        opacity="0.42"
      />
    </svg>
  );
}

export function Navbar({ solid = false }: { solid?: boolean }) {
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
    <header className={cn("aeline-nav", solid && "is-solid")}>
      <div className="aeline-nav-inner">

        <a href="/#top" data-nav-item className="aeline-nav-logo" aria-label="duythaidev home">
          <Mark className="size-6" />
          <span className="text-[17px] font-medium tracking-[-0.03em]">
            duythaidev
          </span>
        </a>

        <nav className="aeline-nav-links" aria-label="Primary">
          {primary.map((l) => (
            <a key={l.href} href={l.href} data-nav-item className="aeline-nav-link">
              {l.label}
            </a>
          ))}

          <div
            className="aeline-nav-dd"
            ref={ddWrap}
            onMouseLeave={() => setDdOpen(false)}
          >
            <button
              type="button"
              data-nav-item
              className="aeline-nav-link"
              aria-expanded={ddOpen}
              aria-haspopup="true"
              onClick={() => setDdOpen((v) => !v)}
            >
              More
              <span className="aeline-nav-chevron" ref={chevron} aria-hidden="true">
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

            <div className="aeline-nav-dd-panel" ref={ddPanel}>
              <div className="aeline-nav-dd-content">
                {more.map((col) => (
                  <div key={col.title} className="aeline-nav-dd-col">
                    <span className="aeline-nav-dd-title">{col.title}</span>
                    {col.items.map((it) => (
                      <a
                        key={it.label}
                        href={it.href}
                        className="aeline-nav-dd-link"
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

        <div className="aeline-nav-actions">
          <a href="/#contact" data-nav-item className="aeline-nav-cta">
            Let&apos;s talk
          </a>

          <button
            type="button"
            className={cn("aeline-menu-btn", menuOpen && "is-open")}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="aeline-menu-lines">
              <span className="aeline-menu-line is-first" ref={line1} />
              <span className="aeline-menu-line is-second" ref={line2} />
              <span className="aeline-menu-line is-third" ref={line3} />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="aeline-nav-mobile" ref={menuPanel}>
          {primary.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="aeline-nav-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#experience"
            className="aeline-nav-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            Career
          </a>
          <a
            href="/#contact"
            className="aeline-nav-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
