import type React from "react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function LogoLoop({ locale }: { locale: Locale }) {
  const { companies } = getContent(locale);
  const t = getDictionary(locale).logoLoop;
  const half = [...companies, ...companies, ...companies];
  const row = [...half, ...half];

  return (
    <section className="border-y border-[#efeff2] py-9">
      <p className="mono-label mb-7 text-center text-[#9a9a9a]">{t.teams}</p>
      <div className="marquee-wrap marquee-mask overflow-hidden">
        <div
          className="marquee-track items-center"
          style={{ "--marquee-duration": "38s" } as React.CSSProperties}
        >
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="mx-7 shrink-0 text-[15px] font-medium tracking-[-0.02em] text-[#050505]/40 transition-colors duration-300 hover:text-[#050505] md:mx-10 md:text-[17px]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
