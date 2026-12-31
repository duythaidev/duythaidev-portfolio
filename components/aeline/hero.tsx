import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { ArrowButton } from "./ui";

const groups = [
  [
    "/projects/ecp.webp",
    "/projects/9study.jpg",
    "/projects/10sat.jpg",
    "/projects/satpencil.jpg",
    "/projects/toeic-pencil.jpg",
    "/projects/lms-pencil.jpg",
    "/projects/aipencil-chat.jpg",
    "/projects/tinz.jpg",
  ],
  [
    "/projects/10tech.jpg",
    "/projects/10education.jpg",
    "/projects/dragontest.jpg",
    "/projects/ielts-frontend.jpg",
    "/projects/tuviuni.jpg",
    "/projects/thienphu.jpg",
    "/projects/ecp.webp",
    "/projects/9study.jpg",
  ],
  [
    "/projects/10sat.jpg",
    "/projects/satpencil.jpg",
    "/projects/toeic-pencil.jpg",
    "/projects/lms-pencil.jpg",
    "/projects/aipencil-chat.jpg",
    "/projects/tinz.jpg",
    "/projects/10tech.jpg",
    "/projects/10education.jpg",
  ],
] as const;

function Stars() {
  return (
    <div className="aeline-hero-stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" width="15" height="15" fill="none">
          <path
            d="M3.88203 13.9987L4.96536 9.31536L1.33203 6.16536L6.13203 5.7487L7.9987 1.33203L9.86536 5.7487L14.6654 6.16536L11.032 9.31536L12.1154 13.9987L7.9987 11.5154L3.88203 13.9987Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const { profile } = getContent(locale);
  const t = getDictionary(locale).hero;

  return (
    <section id="top" className="aeline-hero">
      <div className="aeline-hero-panel">
        <img
          src="/aeline/ai-hero.avif"
          alt=""
          aria-hidden="true"
          data-hero-bg
          className="aeline-hero-bg"
        />

        <div className="aeline-hero-inner">
          <h1 data-hero-split>
            {profile.headline[0]}
            <br />
            <span className="opacity-70">{profile.headline[1]}</span>
          </h1>

          <p data-hero-fade className="aeline-hero-sub">
            {profile.sub}
          </p>

          <div data-hero-fade className="aeline-hero-actions">
            <span data-hero-btn className="inline-flex">
              <ArrowButton href="#work" tone="ghost" showArrow={false}>
                {t.viewWork}
              </ArrowButton>
            </span>
            <span data-hero-btn className="inline-flex">
              <ArrowButton href="#contact" tone="lime">
                {t.getInTouch}
              </ArrowButton>
            </span>
          </div>
        </div>

        <div className="aeline-hero-spacer" />

        <div data-hero-visual className="aeline-hero-arc">
          <div className="aeline-hero-stage">
            {groups.map((cards, groupIndex) => (
              <div
                key={groupIndex}
                data-hero-group={["first", "second", "third"][groupIndex]}
                className="aeline-hero-group"
              >
                {cards.map((card, i) => (
                  <div
                    key={`${card}-${i}`}
                    className={i === 0 ? "aeline-hero-card" : `aeline-hero-card is-${i}`}
                  >
                    <img src={card} alt="" aria-hidden="true" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="aeline-hero-arc-spacer" />

        <div data-hero-fade className="aeline-hero-rating">
          <p>{profile.trustLine.join(" / ")}</p>
          <Stars />
        </div>
      </div>
    </section>
  );
}
