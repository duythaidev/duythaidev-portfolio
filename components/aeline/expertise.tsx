import type React from "react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { SectionHead } from "./ui";

function UiVisual() {
  return (
    <div className="w-[212px] rounded-2xl border border-[#efeff2] bg-white p-3 shadow-[0_12px_34px_rgba(0,0,0,0.06)]">
      <div className="flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-[#e4e4e8]" />
        <span className="size-1.5 rounded-full bg-[#e4e4e8]" />
        <span className="size-1.5 rounded-full bg-[#e4e4e8]" />
      </div>
      <div className="mt-3 h-[54px] rounded-lg bg-[#f7f7f7]" />
      <div data-anim="stagger-text">
        <div className="mt-3 h-1.5 w-[72%] rounded-full bg-[#ececec]" />
        <div className="mt-1.5 h-1.5 w-[46%] rounded-full bg-[#f2f2f2]" />
        <div className="mt-3.5 flex items-center gap-2">
          <span className="h-6 w-[58px] rounded-full bg-[#d6fd70]" />
          <span className="h-6 w-[38px] rounded-full bg-[#f2f2f2]" />
        </div>
      </div>
    </div>
  );
}

const events = [
  { name: "order.created", ms: "12ms" },
  { name: "inventory.reserved", ms: "34ms" },
  { name: "payment.captured", ms: "28ms" },
];

function FlowVisual({ sagaComplete }: { sagaComplete: string }) {
  return (
    <div className="w-[220px] space-y-1.5">
      <div data-anim="stagger-rows" className="space-y-1.5">
        {events.map((e, i) => (
          <div
            key={e.name}
            className="flex items-center gap-2 rounded-lg border border-[#efeff2] bg-white px-2.5 py-2"
          >
            <span
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                i === 1 ? "bg-[#d6fd70] ring-[3px] ring-[#d6fd70]/35" : "bg-[#050505]/20",
              )}
            />
            <span className="font-mono text-[9.5px] tracking-[-0.01em] text-[#3f3f3f]">
              {e.name}
            </span>
            <span className="ml-auto font-mono text-[9px] text-[#b0b0b0]">{e.ms}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 px-1 pt-1.5">
        <span className="h-px flex-1 bg-[#efeff2]" />
        <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#a8a8a8]">
          {sagaComplete}
        </span>
        <span className="h-px flex-1 bg-[#efeff2]" />
      </div>
    </div>
  );
}

const bars = [34, 50, 42, 64, 55, 78, 100];

function PerfVisual({ performance, last7days }: { performance: string; last7days: string }) {
  return (
    <div className="w-[206px] rounded-2xl bg-[#050505] p-4 text-white">
      <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/45">
        {performance}
      </p>
      <p className="mt-1 text-[10.5px] text-white/55">{last7days}</p>
      <div className="mt-2.5 flex items-end gap-2">
        <span className="display text-[1.9rem] leading-none">49%</span>
        <span className="mb-1 rounded-full bg-[#d6fd70] px-1.5 py-0.5 font-mono text-[8.5px] text-[#050505]">
          +2.5%
        </span>
      </div>
      <div
        data-anim="progress"
        className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
      >
        <span className="block h-full rounded-full bg-[#d6fd70]" style={{ width: "49%" }} />
      </div>
      <div data-anim="bar-grow" className="mt-4 flex h-9 items-end gap-1">
        {bars.map((h, i) => (
          <span
            key={i}
            className="bcard_bar flex-1 rounded-[2px]"
            style={{
              height: `${h}%`,
              background: i === bars.length - 1 ? "#d6fd70" : "rgba(255,255,255,0.17)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

type OrbitPill = {
  label: string;
  badge: string;
  img: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
};

const orbitPills: OrbitPill[] = [
  { label: "API", badge: "12ms", img: "/aeline/profile.avif", top: "5%", left: "1%" },
  { label: "Queue", badge: "3.2k/s", img: "/aeline/profile-1.avif", top: "0%", right: "1%" },
  { label: "Cache", badge: "98%", img: "/aeline/profile-2.avif", bottom: "12%", left: "0%" },
  { label: "DB", badge: "4ms", img: "/aeline/users-3.avif", bottom: "1%", right: "3%" },
];

function OrbitVisual() {
  return (
    <div data-anim="orbit-reveal" className="ocard relative size-[236px]">
      {[0, 30, 60].map((inset) => (
        <span
          key={inset}
          className="ocard_ring absolute rounded-full border border-[#e7e7ea]"
          style={{ inset }}
        />
      ))}
      <span className="absolute inset-0 grid place-items-center">
        <span
          data-anim="fade-up"
          className="grid size-14 place-items-center rounded-2xl bg-[#050505] shadow-[0_14px_32px_rgba(0,0,0,0.18)]"
        >
          <span className="font-mono text-[11px] tracking-[0.06em] text-[#d6fd70]">DT</span>
        </span>
      </span>
      {orbitPills.map((p) => (
        <span
          key={p.label}
          data-anim="pill-float"
          className="absolute flex items-center gap-1.5 rounded-full border border-[#efeff2] bg-white py-1 pl-1 pr-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.10)]"
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            bottom: p.bottom,
          }}
        >
          <img src={p.img} alt="" aria-hidden="true" className="size-6 rounded-full object-cover" />
          <span className="font-mono text-[10px] tracking-[-0.01em] text-[#3f3f3f]">{p.label}</span>
          <span className="rounded-full bg-[#d6fd70] px-1.5 py-0.5 font-mono text-[9px] leading-none text-[#050505]">
            {p.badge}
          </span>
        </span>
      ))}
    </div>
  );
}

function VisualFor({
  kind,
  sagaComplete,
  performance,
  last7days,
}: {
  kind: string;
  sagaComplete: string;
  performance: string;
  last7days: string;
}) {
  if (kind === "flow") return <FlowVisual sagaComplete={sagaComplete} />;
  if (kind === "perf") return <PerfVisual performance={performance} last7days={last7days} />;
  if (kind === "orbit") return <OrbitVisual />;
  return <UiVisual />;
}

export function Expertise({ locale }: { locale: Locale }) {
  const { expertise } = getContent(locale);
  const t = getDictionary(locale).expertise;

  return (
    <section id="expertise" className="section-y">
      <div className="shell">
        <div data-reveal>
          <SectionHead
            tag={t.tag}
            title={
              <>
                {t.titleLine1}
                <br className="hidden md:block" /> {t.titleLine2}
              </>
            }
            sub={t.sub}
          />
        </div>

        <div data-reveal="scroll" className="aeline-expertise-wrap mt-12">
          {expertise.map((item, i) => {
            return (
              <article key={item.title} data-anim="card-reveal" className="aeline-expertise-card">
                <div className="aeline-expertise-visual">
                  <VisualFor
                    kind={item.visual}
                    sagaComplete={t.sagaComplete}
                    performance={t.performance}
                    last7days={t.last7days}
                  />
                </div>
                <div className="px-5 pb-6 pt-6 text-center">
                  <h3 data-anim="fade-up" className="display-sm text-[1.25rem]">
                    {item.title}
                  </h3>
                  <p
                    data-anim="fade-up"
                    className="mx-auto mt-2 max-w-[21rem] text-[13.5px] leading-relaxed text-[#585858]"
                  >
                    {item.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
