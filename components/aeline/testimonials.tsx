"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useRef } from "react";
import type { Swiper as SwiperClass } from "swiper";
import { A11y, Keyboard, Mousewheel, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Locale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SectionHead } from "./ui";

const portraits = [
  "/aeline/testimonials-img-1.avif",
  "/aeline/testimonials-img-2.avif",
  "/aeline/testimonials-img-3.avif",
  "/aeline/testimonials-img-4.avif",
];

export function Testimonials({ locale }: { locale: Locale }) {
  const { testimonials } = getContent(locale);
  const t = getDictionary(locale).testimonials;
  const swiperRef = useRef<SwiperClass | null>(null);

  return (
    <section id="testimonials" className="section-y">
      <div className="shell">
        <div data-reveal>
          <SectionHead
            tag={t.tag}
            align="left"
            title={t.title}
            sub={t.sub}
            action={
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  aria-label={t.prevAria}
                  className="grid size-11 place-items-center rounded-full border border-[#e4e4e8] text-[#050505] transition-colors hover:border-[#050505]"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  aria-label={t.nextAria}
                  className="grid size-11 place-items-center rounded-full border border-[#e4e4e8] text-[#050505] transition-colors hover:border-[#050505]"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            }
          />
        </div>

        <div data-reveal className="mt-11">
          <Swiper
            modules={[Navigation, Mousewheel, Keyboard, A11y]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop
            speed={700}
            spaceBetween={12}
            slidesPerView={1}
            mousewheel={{ forceToAxis: true }}
            keyboard={{ enabled: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="aeline-testimonial-swiper"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.name}>
                <article className="aeline-testimonial-card">
                  <img
                    src={portraits[i % portraits.length]}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="aeline-testimonial-photo"
                  />
                  <div className="aeline-testimonial-shade" />
                  <div className="relative flex min-h-[24rem] flex-col justify-between p-6">
                    <Quote className="size-7 text-[#d6fd70]" strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <p className="text-[1.0625rem] leading-[1.5] tracking-[-0.02em] text-white/92">
                        {t.quote}
                      </p>
                      <div className="mt-6 border-t border-white/14 pt-4">
                        <p className="text-[13px] font-medium tracking-[-0.01em]">{t.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                          {t.org}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
