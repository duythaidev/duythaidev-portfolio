import { Check, Compass, Layers, Briefcase } from "lucide-react";
import { SectionHead } from "./ui";
import { engagement } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons = [Compass, Layers, Briefcase];

export function Engagement() {
  return (
    <section id="engagement" className="section-y">
      <div className="shell">
        <div data-reveal>
          <SectionHead
            tag="Engagement"
            title={
              <>
                Three ways to
                <br className="hidden md:block" /> work together
              </>
            }
            sub="Pick the shape that fits where you are. Every option starts with a short call to check the fit."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-2.5 rounded-[40px] bg-[#f7f7f7] p-2.5 md:grid-cols-3">
            {engagement.map((plan, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={plan.name}
                  data-reveal="scale"
                  data-reveal-delay={i * 0.08}
                  className={cn(
                    "flex flex-col rounded-[30px] p-6",
                    plan.highlighted
                      ? "bg-[#d6fd70] md:-my-1.5 md:py-7.5"
                      : "bg-white",
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "grid size-8 place-items-center rounded-[10px]",
                        plan.highlighted
                          ? "bg-[#050505] text-[#d6fd70]"
                          : "bg-[#d6fd70] text-[#050505]",
                      )}
                    >
                      <Icon className="size-4" strokeWidth={1.8} />
                    </span>
                    <span className="mono-label text-[#050505]">{plan.name}</span>
                  </div>

                  <p
                    className={cn(
                      "mt-4 min-h-[40px] text-[13px] leading-relaxed",
                      plan.highlighted ? "text-[#050505]/70" : "text-[#585858]",
                    )}
                  >
                    {plan.blurb}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="display text-[1.9rem]">{plan.price}</span>
                    {plan.unit && (
                      <span className="text-[12.5px] text-[#050505]/50">
                        {plan.unit}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#050505]">
                          <Check className="size-2.5 text-white" strokeWidth={3} />
                        </span>
                        <span className="text-[12.5px] leading-snug text-[#3f3f3f]">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-7 flex h-11 items-center justify-center gap-2 rounded-full bg-[#050505] text-white transition-opacity hover:opacity-85"
                  >
                    <span className="mono-label">{plan.cta}</span>
                    <span className="grid size-6 place-items-center rounded-full bg-[#d6fd70]">
                      <svg
                        viewBox="0 0 24 24"
                        className="size-3"
                        fill="none"
                        stroke="#050505"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
      </div>
    </section>
  );
}
