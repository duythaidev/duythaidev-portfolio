"use client";

import { useState } from "react";
import { SectionHead, ArrowButton } from "./ui";
import { ProjectCard } from "@/components/project-card";
import { PinContainer } from "@/components/ui/3d-pin";
import { projects, type ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

const FILTERS: { label: Filter; note: string }[] = [
  { label: "All", note: "Everything" },
  { label: "Platform", note: "Public products" },
  { label: "Internal", note: "Enterprise" },
];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="section-y">
      <div className="shell">

        <div data-reveal>
          <SectionHead
            tag="Selected work"
            align="left"
            title={
              <>
                Things I&apos;ve shipped
                <br className="hidden md:block" /> and still stand behind
              </>
            }
            sub={`${projects.length} projects: platforms and internal systems. Every thumbnail is the real first screen from production.`}
            action={
              <ArrowButton href="https://github.com/duythaidev" tone="outline" size="sm">
                GitHub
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
            return (
              <button
                key={label}
                type="button"
                onClick={() => setFilter(label)}
                aria-pressed={active}
                className={cn("aeline-filter", active && "is-active")}
              >
                {label}
                <span className="aeline-filter-count">
                  {String(count).padStart(2, "0")}
                </span>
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
