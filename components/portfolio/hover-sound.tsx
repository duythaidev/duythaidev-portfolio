"use client";

import { useEffect } from "react";
import { closeAudio, playTick, unlockAudio } from "@/lib/sound";

export function HoverSound() {
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.location.pathname.startsWith("/admin")
    ) {
      return;
    }

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const control = target.closest("a, button");
      if (!control) return;
      const from = event.relatedTarget;
      if (from instanceof Node && control.contains(from)) return;
      playTick();
    };

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio);
    document.addEventListener("mouseover", onMouseOver, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      document.removeEventListener("mouseover", onMouseOver);
      closeAudio();
    };
  }, []);

  return null;
}
