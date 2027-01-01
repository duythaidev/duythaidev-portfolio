"use client";

import { type RefObject, useEffect, useRef } from "react";

export function SectionCursor({ zoneRef }: { zoneRef: RefObject<HTMLElement | null> }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!zone || !dot || !ring || !label) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    zone.classList.add("cursor-zone");
    document.documentElement.classList.add("has-section-cursor");

    const onMove = (event: PointerEvent) => {
      const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = position;
      ring.style.transform = position;
      const target = event.target;
      const hot = target instanceof Element ? target.closest("[data-cursor-label]") : null;
      const text = hot?.getAttribute("data-cursor-label") ?? "";
      const labeled = Boolean(text);
      if (labeled) label.textContent = text;
      ring.classList.toggle("is-labeled", labeled);
      dot.classList.toggle("is-labeled", labeled);
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      onMove(event);
    };

    const onLeave = () => {
      dot.classList.remove("is-visible", "is-labeled");
      ring.classList.remove("is-visible", "is-labeled", "is-pressed");
    };

    const onDown = () => ring.classList.add("is-pressed");
    const onUp = () => ring.classList.remove("is-pressed");

    zone.addEventListener("pointerenter", onEnter);
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    zone.addEventListener("pointerdown", onDown);
    zone.addEventListener("pointerup", onUp);

    return () => {
      zone.removeEventListener("pointerenter", onEnter);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      zone.removeEventListener("pointerdown", onDown);
      zone.removeEventListener("pointerup", onUp);
      zone.classList.remove("cursor-zone");
      document.documentElement.classList.remove("has-section-cursor");
    };
  }, [zoneRef]);

  return (
    <>
      <div ref={dotRef} className="section-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="section-cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="section-cursor-label" />
      </div>
    </>
  );
}
