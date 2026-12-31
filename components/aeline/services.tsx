"use client";

import { Code2, Gauge, Layers } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { ArrowButton, SectionHead } from "./ui";

const icons = [Code2, Layers, Gauge];
const images = [
  "/aeline/service-img.webp",
  "/aeline/service-img-2.webp",
  "/aeline/service-img-3.webp",
];

export function Services({ locale }: { locale: Locale }) {
  const { services } = getContent(locale);
  const t = getDictionary(locale).services;
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % services.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [hovering]);

  return (
    <section id="services" className="section-y">
      <div className="shell">
        <div data-reveal>
          <SectionHead
            tag={t.tag}
            align="left"
            title={
              <>
                {t.titleLine1}
                <br className="hidden md:block" /> {t.titleLine2}
              </>
            }
            sub={t.sub}
            action={
              <ArrowButton href="#contact" tone="outline" size="sm">
                {t.action}
              </ArrowButton>
            }
          />
        </div>

        <div
          className="aeline-services-wrap mt-12"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {services.map((service, i) => {
            const Icon = icons[i];
            const expanded = active === i;
            return (
              <article
                key={service.title}
                data-reveal="scroll"
                data-reveal-delay={i * 0.08}
                className={cn("aeline-service-card", expanded && "is-expanded")}
                onMouseEnter={() => setActive(i)}
                onFocus={() => {
                  setActive(i);
                  setHovering(true);
                }}
                onBlur={() => setHovering(false)}
                tabIndex={0}
              >
                <div className="aeline-service-body">
                  <span className="aeline-service-icon">
                    <Icon className="size-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="aeline-service-title">{service.title}</h3>
                    <p className="aeline-service-text">{service.body}</p>
                  </div>
                </div>

                <div className="aeline-service-media">
                  <img src={images[i]} alt="" aria-hidden="true" loading="lazy" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
