"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { SectionCursor } from "./section-cursor";
import { ArrowButton, Chip, SectionHead } from "./ui";

export function Experience({ locale }: { locale: Locale }) {
  const { experience } = getContent(locale);
  const t = getDictionary(locale).experience;
  const [active, setActive] = useState(0);
  const zoneRef = useRef<HTMLElement>(null);
  const item = experience[active];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section ref={zoneRef} id="experience" className="section-y">
      <SectionCursor zoneRef={zoneRef} />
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
              <span data-cursor-label={t.cursorSay}>
                <ArrowButton href="#contact" tone="outline" size="sm">
                  {t.action}
                </ArrowButton>
              </span>
            }
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div data-reveal="scroll">
            <div className="mb-5 flex items-baseline justify-between border-b border-[#efeff2] pb-4">
              <span className="eyebrow">{t.timeline}</span>
              <span className="mono-label text-[#a0a0a0]">{t.since}</span>
            </div>

            <ol className="relative">
              <span
                className="pointer-events-none absolute bottom-6 left-[5px] top-6 w-px bg-[#efeff2]"
                aria-hidden="true"
              />
              {experience.map((entry, i) => {
                const selected = i === active;
                return (
                  <li key={entry.period} className="relative">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={selected}
                      data-cursor-label={t.cursorView}
                      className={cn(
                        "group relative flex w-full items-start gap-4 border-b border-[#efeff2] py-5 pl-8 pr-2 text-left transition-colors last:border-b-0",
                        selected ? "bg-[#fafafa]" : "hover:bg-[#fafafa]",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute left-[1px] top-[26px] size-[9px] rounded-full border-2 transition-colors",
                          selected
                            ? "border-[#050505] bg-[#d6fd70]"
                            : "border-[#d8d8d8] bg-white group-hover:border-[#050505]/50",
                        )}
                        aria-hidden="true"
                      />

                      <span className="mono-label shrink-0 pt-[3px] text-[10px] text-[#a0a0a0]">
                        {pad(i + 1)}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="mono-label flex items-center gap-2 text-[10px] text-[#8a8a8a]">
                          {entry.period}
                          {entry.current && (
                            <span className="size-1 rounded-full bg-[#050505]" aria-hidden="true" />
                          )}
                        </span>
                        <span
                          className={cn(
                            "display-sm mt-1.5 block text-[1.05rem] transition-colors md:text-[1.15rem]",
                            selected
                              ? "text-[#050505]"
                              : "text-[#585858] group-hover:text-[#050505]",
                          )}
                        >
                          {entry.role}
                        </span>
                        <span className="mono-label mt-1.5 block text-[9.5px] tracking-[0.08em] text-[#9a9a9a]">
                          {entry.company}
                        </span>
                        <span
                          className={cn(
                            "mt-2 inline-flex items-center gap-1 text-[11px] transition-opacity",
                            selected ? "text-[#050505] opacity-100" : "text-[#8a8a8a] opacity-60",
                          )}
                        >
                          {entry.milestone}
                          {selected && <ArrowRight className="size-3" strokeWidth={1.5} />}
                        </span>
                      </span>

                      <ArrowUpRight
                        className={cn(
                          "mt-1 size-4 shrink-0 transition-all",
                          selected
                            ? "rotate-45 text-[#050505] opacity-100"
                            : "text-[#a0a0a0] opacity-0 group-hover:opacity-100",
                        )}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              {experience.map((entry, i) => (
                <span
                  key={entry.period}
                  className={cn(
                    "h-[3px] flex-1 rounded-full transition-colors",
                    i <= active ? "bg-[#050505]" : "bg-[#efeff2]",
                  )}
                />
              ))}
            </div>
          </div>

          <div
            data-reveal="right"
            data-reveal-delay="0.08"
            className="self-start lg:sticky lg:top-28"
          >
            <motion.article
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[32px] border border-[#efeff2] bg-white p-6 md:p-9"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="mono-label text-[10px] text-[#8a8a8a]">{item.period}</span>
                  {item.current && <Chip tone="lime">{t.current}</Chip>}
                </div>
                <span className="mono-label text-[10px] text-[#a0a0a0]">
                  {pad(active + 1)} / {pad(experience.length)}
                </span>
              </div>

              <h3 className="display mt-5 text-[clamp(1.4rem,3vw,2rem)] tracking-[-0.035em]">
                {item.role}
              </h3>
              <p className="mono-label mt-2 text-[10px] tracking-[0.08em] text-[#585858]">
                {item.company}
              </p>

              <div className="my-7 border-t border-[#efeff2]" />

              <p className="eyebrow">{t.achievements}</p>
              <ol className="mt-4">
                {item.points.map((point, i) => (
                  <li
                    key={point}
                    className="flex gap-3 border-b border-[#efeff2] py-3 last:border-b-0"
                  >
                    <span className="mono-label w-5 shrink-0 pt-[2px] text-[10px] text-[#a0a0a0]">
                      {pad(i + 1)}
                    </span>
                    <ArrowRight
                      className="mt-[3px] size-3.5 shrink-0 text-[#050505]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="text-[13.5px] leading-relaxed text-[#585858]">{point}</span>
                  </li>
                ))}
              </ol>

              {item.tags && (
                <>
                  <div className="my-7 border-t border-[#efeff2]" />
                  <p className="eyebrow">{t.featuredStack}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#f2f2f2] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6a6a6a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-8 flex items-center justify-between border-t border-[#efeff2] pt-4">
                <span className="mono-label text-[9.5px] text-[#a0a0a0]">{item.milestone}</span>
                <span className="mono-label text-[9.5px] text-[#a0a0a0]">{t.careerFooter}</span>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
