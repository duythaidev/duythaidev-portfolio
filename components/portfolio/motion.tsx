"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect } from "react";

export function PortfolioMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const tickers: Array<() => void> = [];
    let onBoot: (() => void) | undefined;
    let fallback = 0;
    let ctx: gsap.Context | undefined;
    let started = false;

    const startMotion = () => {
      if (started) return;
      started = true;
      if (onBoot) window.removeEventListener("boot:done", onBoot);
      window.clearTimeout(fallback);

      ctx = gsap.context(() => {
        const hero = document.querySelector("[data-hero-split]");
        if (hero) {
          const split = new SplitText(hero, {
            type: "words",
            wordsClass: "hero-word",
          });
          gsap.from(split.words, {
            yPercent: 110,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: { amount: 0.5 },
          });
        }

        gsap.fromTo(
          "[data-nav-item]",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: "sine.out",
            stagger: { amount: 0.5, from: "center" },
          },
        );

        gsap.from("[data-hero-fade]", {
          opacity: 0,
          y: 18,
          duration: 0.7,
          delay: 0.18,
          ease: "power2.out",
          stagger: 0.08,
        });

        gsap.fromTo(
          "[data-hero-btn]",
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: "power2.out",
            delay: 0.3,
            stagger: { amount: 0.25 },
          },
        );

        gsap.from("[data-hero-visual]", {
          scale: 0,
          opacity: 0,
          duration: 1.1,
          ease: "sine.out",
        });

        gsap.from("[data-hero-bg]", {
          scale: 1.18,
          duration: 1.6,
          ease: "power1.inOut",
        });

        (
          [
            ["first", -15],
            ["second", -30],
            ["third", 0],
          ] as const
        ).forEach(([name, start]) => {
          const el = document.querySelector(`[data-hero-group="${name}"]`);
          if (!el) return;
          gsap.set(el, { rotation: start, z: 1 });
          gsap.to(el, {
            rotation: start - 360,
            duration: 40,
            ease: "none",
            repeat: -1,
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const variant = el.dataset.reveal;
          const delay = Number(el.dataset.revealDelay ?? 0);
          const from: gsap.TweenVars = { opacity: 0 };
          if (variant === "right") from.x = 80;
          else if (variant === "scale") from.scale = 0.82;
          else if (variant === "scroll") {
            from.scale = 0.92;
            from.y = 18;
          } else from.y = 26;

          gsap.fromTo(el, from, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });

        const smartPlay = (el: Element, tl: gsap.core.Timeline, delay = 0.3) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.85) {
            tl.delay(delay).play();
          } else {
            ScrollTrigger.create({
              trigger: el,
              start: "top 85%",
              once: true,
              onEnter: () => tl.play(),
            });
          }
        };

        gsap.utils.toArray<HTMLElement>('[data-anim="card-reveal"]').forEach((c) => {
          const tl = gsap.timeline({ paused: true });
          gsap.set(c, { autoAlpha: 0, scale: 0.94 });
          tl.to(c, { autoAlpha: 1, scale: 1, duration: 0.55, ease: "power3.out" });

          const labels = Array.from(
            c.querySelectorAll<HTMLElement>('[data-anim="fade-up"]'),
          ).filter((el) => !el.closest('[data-anim="orbit-reveal"]'));
          if (labels.length) {
            gsap.set(labels, { autoAlpha: 0, y: 10 });
            tl.to(
              labels,
              { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" },
              "-=0.4",
            );
          }

          c.querySelectorAll<HTMLElement>('[data-anim="progress"]').forEach((bar) => {
            const fill = bar.firstElementChild as HTMLElement | null;
            if (!fill) return;
            const w = fill.style.width || "49%";
            gsap.set(fill, { width: "0%" });
            tl.to(fill, { width: w, duration: 0.9, ease: "power2.inOut" }, "-=0.15");
          });

          c.querySelectorAll<HTMLElement>('[data-anim="stagger-rows"]').forEach((rows) => {
            gsap.set(rows.children, { autoAlpha: 0, x: 20 });
            tl.to(
              rows.children,
              { autoAlpha: 1, x: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" },
              "-=0.35",
            );
          });

          const chart = c.querySelector<HTMLElement>('[data-anim="bar-grow"]');
          if (chart) {
            const bars = chart.querySelectorAll(".bcard_bar");
            gsap.set(bars, { scaleY: 0, transformOrigin: "bottom center" });
            tl.to(
              bars,
              { scaleY: 1, duration: 0.6, stagger: 0.09, ease: "back.out(1.4)" },
              "-=0.1",
            );
          }

          c.querySelectorAll<HTMLElement>('[data-anim="stagger-text"]').forEach((st) => {
            gsap.set(st.children, { autoAlpha: 0, y: 12 });
            tl.to(
              st.children,
              { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.09, ease: "power2.out" },
              "-=0.35",
            );
          });

          smartPlay(c, tl);
        });

        gsap.utils.toArray<HTMLElement>('[data-anim="orbit-reveal"]').forEach((o) => {
          const tl = gsap.timeline({ paused: true });
          const pills = Array.from(o.querySelectorAll<HTMLElement>('[data-anim="pill-float"]'));
          const rings = o.querySelectorAll(".ocard_ring");
          const center = o.querySelector<HTMLElement>('[data-anim="fade-up"]');

          gsap.set(o, { autoAlpha: 0 });
          gsap.set(rings, { scale: 0, autoAlpha: 0 });
          if (center) gsap.set(center, { scale: 0, autoAlpha: 0 });
          gsap.set(pills, { autoAlpha: 0, scale: 0.7 });

          tl.to(o, { autoAlpha: 1, duration: 0.25 }).to(
            rings,
            { scale: 1, autoAlpha: 1, duration: 0.45, stagger: 0.06, ease: "back.out(2)" },
            "-=0.15",
          );
          if (center) {
            tl.to(center, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2)" }, "-=0.4");
          }
          tl.to(
            pills,
            { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.06, ease: "back.out(1.5)" },
            "-=0.35",
          );

          tl.call(() => {
            const oR = o.getBoundingClientRect();
            const cx = oR.left + oR.width / 2;
            const cy = oR.top + oR.height / 2;
            const durations = [50, 60, 45, 55];
            pills.forEach((pill, i) => {
              const pR = pill.getBoundingClientRect();
              const dx = pR.left + pR.width / 2 - cx;
              const dy = pR.top + pR.height / 2 - cy;
              const radius = Math.hypot(dx, dy);
              const start = Math.atan2(dy, dx);
              const ox = Math.cos(start) * radius;
              const oy = Math.sin(start) * radius;
              const speed = (2 * Math.PI) / (durations[i] || 50);
              let angle = start;
              const tick = () => {
                angle += (speed * gsap.ticker.deltaRatio(60)) / 60;
                gsap.set(pill, {
                  x: Math.cos(angle) * radius - ox,
                  y: Math.sin(angle) * radius - oy,
                });
              };
              gsap.ticker.add(tick);
              tickers.push(tick);
            });
          });

          smartPlay(o, tl);
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count ?? 0);
          const suffix = el.dataset.suffix ?? "";
          const value = { n: 0 };
          gsap.to(value, {
            n: target,
            duration: 1.5,
            ease: "power1.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(value.n)}${suffix}`;
            },
          });
        });

        ScrollTrigger.refresh();
      });
    };

    if (document.documentElement.dataset.bootSeen === "1") {
      startMotion();
    } else {
      onBoot = startMotion;
      window.addEventListener("boot:done", onBoot, { once: true });
      fallback = window.setTimeout(startMotion, 3200);
    }

    return () => {
      if (onBoot) window.removeEventListener("boot:done", onBoot);
      window.clearTimeout(fallback);
      tickers.forEach((t) => {
        gsap.ticker.remove(t);
      });
      ctx?.revert();
    };
  }, []);

  return null;
}
