"use client";

import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

const RUN_MS = 1400;
const EXPAND_MS = 460;
const LIFT_MS = 680;
const SEEN_KEY = "duythaidev:boot";

type Stage = "run" | "expand" | "lift" | "done";

export function BootLoader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).loader;
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<Stage>("run");
  const lifting = useRef(false);
  const timers = useRef<number[]>([]);
  const previousOverflow = useRef("");

  const finish = useCallback(() => {
    document.body.style.overflow = previousOverflow.current;
    document.documentElement.dataset.bootSeen = "1";
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      return;
    }
  }, []);

  const startLift = useCallback(() => {
    if (lifting.current) return;
    lifting.current = true;
    setProgress(100);
    setStage("lift");
    window.dispatchEvent(new Event("boot:done"));
    const id = window.setTimeout(() => {
      setStage("done");
      finish();
    }, LIFT_MS);
    timers.current.push(id);
  }, [finish]);

  const skip = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lifting.current = true;
      setStage("done");
      window.dispatchEvent(new Event("boot:done"));
      finish();
      return;
    }
    startLift();
  }, [finish, startLift]);

  useEffect(() => {
    if (
      document.documentElement.dataset.bootSeen === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      lifting.current = true;
      setStage("done");
      return;
    }

    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (lifting.current) return;
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / RUN_MS);
      const eased = 1 - (1 - linear) ** 2.4;
      setProgress(Math.round(eased * 100));
      if (linear < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setStage("expand");
        const id = window.setTimeout(startLift, EXPAND_MS);
        timers.current.push(id);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      for (const id of timers.current) window.clearTimeout(id);
      document.body.style.overflow = previousOverflow.current;
    };
  }, [startLift]);

  if (stage === "done") return null;

  const phaseIndex = progress < 34 ? 0 : progress < 72 ? 1 : 2;
  const ringStyle = { "--boot-progress": `${progress}%` } as CSSProperties;

  return (
    <div className={`boot-loader is-${stage}`} role="status" aria-label={t.status}>
      <div className="boot-grid" aria-hidden="true" />
      <div className="boot-glow" aria-hidden="true" />
      <div className="boot-wipe" aria-hidden="true" />

      <div className="boot-bar boot-bar-top mono-label">
        <span>duythaidev</span>
        <span>{progress === 100 ? t.ready : t.status}</span>
      </div>

      <div className="boot-center">
        <div className="boot-orbit" aria-hidden="true" style={ringStyle}>
          <span className="boot-track boot-track-outer" />
          <span className="boot-track boot-track-inner" />
          <span className="boot-node boot-node-a" />
          <span className="boot-node boot-node-b" />
          <div className="boot-core">
            <svg viewBox="0 0 24 24" className="boot-mark" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="7.5" height="18" rx="3.75" fill="currentColor" />
              <rect
                x="13.5"
                y="3"
                width="7.5"
                height="18"
                rx="3.75"
                fill="currentColor"
                opacity="0.42"
              />
            </svg>
          </div>
        </div>

        <div className="boot-readout" aria-hidden="true">
          <span className="boot-count">{String(progress).padStart(3, "0")}</span>
          <span className="boot-percent">%</span>
        </div>

        <div className="boot-status mono-label" aria-hidden="true">
          <span className="boot-phase">{t.phases[phaseIndex]}</span>
        </div>

        <div className="boot-rail" aria-hidden="true">
          <span className="boot-rail-fill" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>

      <div className="boot-bar boot-bar-bottom mono-label">
        <span>{t.location}</span>
        <button type="button" onClick={skip} className="boot-skip">
          {t.skip}
        </button>
      </div>
    </div>
  );
}
