/** Repeat items enough times to fill a seamless marquee track. */
export function buildMarqueeRow<T>(items: readonly T[], repeats = 6): T[] {
  return Array.from({ length: repeats }, () => items).flat();
}
