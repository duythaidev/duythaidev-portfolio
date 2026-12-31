"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { PinContainer } from "@/components/ui/3d-pin";
import { env } from "@/lib/env";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { ArrowButton, SectionHead } from "./ui";

type Filter = "All" | "Platform" | "Internal";

export function Projects({ locale }: { locale: Locale }) {
  const { projects } = getContent(locale);
  const t = getDictionary(locale).projects;
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const FILTERS: { label: Filter; note: string }[] = [
    { label: "All", note: t.notes.all },
    { label: "Platform", note: t.notes.platform },
    { label: "Internal", note: t.notes.internal },
  ];

  return (
    <section id="work" className="section-y">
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
            sub={t.sub.replace("{count}", String(projects.length))}
            action={
              <ArrowButton href={env.GITHUB_URL} tone="outline" size="sm">
                {t.action}
              </ArrowButton>
            }
          />
        </div>

        <div data-reveal className="aeline-filters">
          {FILTERS.map(({ label, note }) => {
            const count =
              label === "All"
                ? projects.length
                : projects.filter((p) => p.category === label).length;
            const active = filter === label;
            const display =
              label === "All"
                ? t.filters.all
                : label === "Platform"
                  ? t.filters.platform
                  : t.filters.internal;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setFilter(label)}
                aria-pressed={active}
                className={cn("aeline-filter", active && "is-active")}
              >
                {display}
                <span className="aeline-filter-count">{String(count).padStart(2, "0")}</span>
                <span className="sr-only">{note}</span>
              </button>
            );
          })}
        </div>

        <div className="aeline-work-grid">
          {visible.map((project, index) => (
            <div key={project.title} data-reveal="scale">
              <PinContainer
                title={project.meta}
                href={project.href || undefined}
                containerClassName="h-[26rem]"
              >
                <ProjectCard
                  project={{
                    title: project.title,
                    description: project.summary,
                    image: project.image,
                    link: project.href,
                    featured: project.featured,
                  }}
                  index={index}
                  isInView
                />
              </PinContainer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
