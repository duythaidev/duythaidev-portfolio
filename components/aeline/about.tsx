import { Sparkles, Zap } from "lucide-react";
import type React from "react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { AvatarStack } from "./ui";

function TitleIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-1.5 inline-grid size-8 translate-y-[-2px] place-items-center rounded-[10px] bg-[#d6fd70] align-middle md:size-10 md:rounded-xl">
      {children}
    </span>
  );
}

function statParts(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  return match ? { n: Number(match[1]), suffix: match[2] } : { n: 0, suffix: value };
}

export function About({ locale }: { locale: Locale }) {
  const { about, testimonials } = getContent(locale);
  const t = getDictionary(locale).about;
  const [years, commitment, products, users] = about.stats;
  const y = statParts(years.value);
  const c = statParts(commitment.value);
  const p = statParts(products.value);
  const u = statParts(users.value);

  return (
    <section id="about" className="section-y">
      <div className="shell">
        <div data-reveal className="flex flex-col items-center">
          <span className="eyebrow">{t.eyebrow}</span>
        </div>

        <div data-reveal className="mt-6 flex justify-center">
          <h2 className="display max-w-[44rem] text-center text-[clamp(1.9rem,4vw,3rem)]">
            {about.lead}{" "}
            <TitleIcon>
              <Sparkles className="size-4 md:size-5" />
            </TitleIcon>{" "}
            {about.leadAccent}{" "}
            <TitleIcon>
              <Zap className="size-4 md:size-5" />
            </TitleIcon>{" "}
            {about.tail}
          </h2>
        </div>

        <p
          data-reveal
          className="mx-auto mt-6 max-w-[38rem] text-center text-[0.9375rem] leading-relaxed text-[#585858]"
        >
          {about.body}
        </p>

        <div className="aeline-about-grid mt-12">
          <article data-reveal="scale" className="aeline-about-card aeline-about-photo">
            <img
              src="/profile.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a45]/85 via-[#0b2a45]/20 to-transparent" />

            <div className="relative flex items-center justify-between">
              <span className="aeline-about-label">duythaidev</span>
              <span className="grid size-10 place-items-center rounded-xl bg-white text-[#050505]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M16 20V13H20V20H16ZM10 20V4H14V20H10ZM4 20V9H8V20H4Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </div>

            <div className="relative">
              <p className="aeline-about-number" data-count={y.n} data-suffix={y.suffix}>
                {years.value}
              </p>
              <p className="mt-3 max-w-[15rem] text-[0.8125rem] leading-relaxed text-white/80">
                {years.note}
              </p>
            </div>
          </article>

          <article
            data-reveal="scale"
            data-reveal-delay="0.06"
            className="aeline-about-card aeline-about-commit"
          >
            <div>
              <p className="aeline-about-label text-[#8a8a8a]">{commitment.label}</p>
              <p className="aeline-about-number mt-4" data-count={c.n} data-suffix={c.suffix}>
                {commitment.value}
              </p>
            </div>
            <div>
              <AvatarStack size={30} />
              <p className="mt-4 max-w-[18rem] text-[0.8125rem] leading-relaxed text-[#585858]">
                “{testimonials[0].quote}”
              </p>
            </div>
          </article>

          <article
            data-reveal="scale"
            data-reveal-delay="0.12"
            className="aeline-about-card aeline-about-products"
          >
            <div>
              <p className="aeline-about-label text-[#050505]/55">{products.label}</p>
              <p className="aeline-about-number mt-4" data-count={p.n} data-suffix={p.suffix}>
                {products.value}
              </p>
            </div>
            <p className="mt-6 max-w-[16rem] text-[0.8125rem] leading-relaxed text-[#050505]/70">
              {products.note}
            </p>
          </article>

          <article
            data-reveal="scale"
            data-reveal-delay="0.18"
            className="aeline-about-card aeline-about-users"
          >
            <p className="aeline-about-label text-white/45">{users.label}</p>
            <div className="flex items-end justify-between gap-4">
              <p className="aeline-about-number" data-count={u.n} data-suffix={u.suffix}>
                {users.value}
              </p>
              <p className="max-w-[12rem] pb-1 text-[0.75rem] leading-relaxed text-white/60">
                {users.note}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
