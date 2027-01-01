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

    let x = 0;
    let y = 0;
    let pressed = false;

    const render = () => {
      const base = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      dot.style.transform = base;
      ring.style.transform = `${base} scale(${pressed ? 0.88 : 1})`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      render();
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
      pressed = false;
      dot.classList.remove("is-visible", "is-labeled");
      ring.classList.remove("is-visible", "is-labeled");
      render();
    };

    const onDown = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      pressed = true;
      render();
    };

    const onUp = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      pressed = false;
      render();
    };

    zone.addEventListener("pointerenter", onEnter);
    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    zone.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      zone.removeEventListener("pointerenter", onEnter);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      zone.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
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
