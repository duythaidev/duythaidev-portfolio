"use client";

import { type RefObject, useRef } from "react";
import type { IconType } from "react-icons";
import {
  SiApachekafka,
  SiDocker,
  SiExpress,
  SiFramer,
  SiKeycloak,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { AnimatedBeam } from "@/components/animated-beam";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SectionHead } from "./ui";

const TECH: Record<string, { Icon: IconType; color: string }> = {
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "React 19": { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#050505" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  Motion: { Icon: SiFramer, color: "#0055FF" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  NestJS: { Icon: SiNestjs, color: "#E0234E" },
  Express: { Icon: SiExpress, color: "#050505" },
  "Java 17": { Icon: SiOpenjdk, color: "#E76F00" },
  "Spring Boot": { Icon: SiSpringboot, color: "#6DB33F" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  Prisma: { Icon: SiPrisma, color: "#2D3748" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Redis: { Icon: SiRedis, color: "#DC382D" },
  RabbitMQ: { Icon: SiRabbitmq, color: "#FF6600" },
  Kafka: { Icon: SiApachekafka, color: "#231F20" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  Keycloak: { Icon: SiKeycloak, color: "#008AAA" },
};

const beamProps = {
  pathColor: "#050505",
  pathOpacity: 0.22,
  pathWidth: 2,
  gradientStartColor: "#050505",
  gradientStopColor: "#a3e635",
  className: "hidden md:block",
};

function GroupCard({
  label,
  items,
  anchorSide,
  anchorRef,
}: {
  label: string;
  items: string[];
  anchorSide: "left" | "right";
  anchorRef: RefObject<HTMLSpanElement | null>;
}) {
  return (
    <article className="relative z-10 rounded-2xl border border-[#efeff2] bg-white p-4 shadow-[0_8px_24px_rgba(5,5,5,0.04)]">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9a9a9a]">{label}</p>

      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
        {items.map((item) => {
          const tech = TECH[item];
          return (
            <li
              key={item}
              className="flex items-center gap-2 text-[13px] leading-tight text-[#3f3f3f]"
            >
              {tech && (
                <tech.Icon
                  className="size-4 shrink-0"
                  style={{ color: tech.color }}
                  aria-hidden="true"
                />
              )}
              <span>{item}</span>
            </li>
          );
        })}
      </ul>

      <span
        ref={anchorRef}
        aria-hidden="true"
        className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#d6fd70] opacity-0 ring-4 ring-[#d6fd70]/25 md:opacity-100 ${
          anchorSide === "left" ? "-right-1 translate-x-1/2" : "-left-1 -translate-x-1/2"
        }`}
      />
    </article>
  );
}

export function TechStack({ locale }: { locale: Locale }) {
  const { stackGroups } = getContent(locale);
  const t = getDictionary(locale).techStack;
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const frontendRef = useRef<HTMLSpanElement>(null);
  const backendRef = useRef<HTMLSpanElement>(null);
  const dataRef = useRef<HTMLSpanElement>(null);
  const infraRef = useRef<HTMLSpanElement>(null);

  const [frontend, backend, data, infra] = stackGroups;

  return (
    <section id="stack" className="section-y">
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
          />
        </div>

        <div data-reveal className="mx-auto mt-12 w-full max-w-6xl">
          <div className="rounded-[2rem] border border-[#efeff2] bg-white p-2.5 shadow-[0_18px_44px_rgba(5,5,5,0.05)]">
            <div
              ref={containerRef}
              className="relative overflow-hidden rounded-[1.5rem] bg-[#f7f7f7] p-4 md:px-8 md:py-10"
            >
              <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[minmax(0,330px)_minmax(120px,1fr)_minmax(0,330px)] md:gap-y-5">
                <div className="order-1 flex justify-center md:order-none md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
                  <div
                    ref={hubRef}
                    className="grid size-16 place-items-center rounded-full bg-[#050505] shadow-[0_0_0_6px_rgba(214,253,112,0.3),0_0_34px_rgba(214,253,112,0.5)] md:size-20 [&_svg]:size-7 [&_svg]:fill-[#d6fd70]"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                    </svg>
                  </div>
                </div>

                <div className="order-2 md:order-none md:col-start-1 md:row-start-1">
                  <GroupCard
                    label={frontend.label}
                    items={frontend.items}
                    anchorSide="left"
                    anchorRef={frontendRef}
                  />
                </div>

                <div className="order-3 md:order-none md:col-start-3 md:row-start-1">
                  <GroupCard
                    label={backend.label}
                    items={backend.items}
                    anchorSide="right"
                    anchorRef={backendRef}
                  />
                </div>

                <div className="order-4 md:order-none md:col-start-1 md:row-start-2">
                  <GroupCard
                    label={data.label}
                    items={data.items}
                    anchorSide="left"
                    anchorRef={dataRef}
                  />
                </div>

                <div className="order-5 md:order-none md:col-start-3 md:row-start-2">
                  <GroupCard
                    label={infra.label}
                    items={infra.items}
                    anchorSide="right"
                    anchorRef={infraRef}
                  />
                </div>
              </div>

              <AnimatedBeam
                {...beamProps}
                containerRef={containerRef}
                fromRef={frontendRef}
                toRef={hubRef}
                curvature={40}
                endXOffset={-36}
                endYOffset={-18}
              />
              <AnimatedBeam
                {...beamProps}
                containerRef={containerRef}
                fromRef={dataRef}
                toRef={hubRef}
                curvature={-40}
                endXOffset={-36}
                endYOffset={18}
              />
              <AnimatedBeam
                {...beamProps}
                containerRef={containerRef}
                fromRef={backendRef}
                toRef={hubRef}
                curvature={40}
                endXOffset={36}
                endYOffset={-18}
                reverse
              />
              <AnimatedBeam
                {...beamProps}
                containerRef={containerRef}
                fromRef={infraRef}
                toRef={hubRef}
                curvature={-40}
                endXOffset={36}
                endYOffset={18}
                reverse
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
