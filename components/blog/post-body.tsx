import type { ReactNode } from "react";

export type TocItem = { id: string; label: string; level: number };

const headingId = (label: string) =>
  label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export function extractToc(body: string): TocItem[] {
  return body
    .split("\n")
    .map((line) => /^(#{1,3})\s+(.+)$/.exec(line.trim()))
    .filter((m): m is RegExpExecArray => Boolean(m))
    .map((m) => ({
      level: m[1].length,
      label: m[2].trim(),
      id: headingId(m[2].trim()),
    }));
}

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function safeHref(href: string): string {
  return /^(https?:\/\/|mailto:|\/)/i.test(href) ? href : "#";
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-medium text-[#050505]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={key}
          className="rounded-md bg-[#f2f2f2] px-1.5 py-0.5 font-mono text-[0.9em] text-[#050505]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <a
          key={key}
          href={safeHref(link[2])}
          className="text-[#050505] underline underline-offset-4"
        >
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

/** Markdown tối giản: heading (#), danh sách (-), đoạn, in đậm, code inline, link. */
export function PostBody({ body }: { body: string }) {
  const blocks = body.split(/\n\s*\n/).filter(Boolean);
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        const trimmed = block.trim();
        const heading = /^(#{1,3})\s+(.+)$/.exec(trimmed);
        if (heading) {
          const level = heading[1].length;
          const label = heading[2].trim();
          const id = headingId(label);
          if (level === 1) {
            return (
              <h2 key={i} id={id} className="display-sm pt-4 text-[1.35rem] text-[#050505]">
                {label}
              </h2>
            );
          }
          if (level === 2) {
            return (
              <h3 key={i} id={id} className="display-sm pt-2 text-[1.15rem] text-[#050505]">
                {label}
              </h3>
            );
          }
          return (
            <h4 key={i} id={id} className="mono-label pt-2 text-[11px] text-[#050505]">
              {label}
            </h4>
          );
        }

        const lines = trimmed.split("\n");
        if (lines.every((line) => /^\s*-\s+/.test(line))) {
          return (
            <ul key={i} className="space-y-2 pl-1">
              {lines.map((line, j) => (
                <li key={j} className="flex gap-3 text-[15px] leading-[1.8] text-[#585858]">
                  <span className="mt-[2px] text-[#050505]">•</span>
                  <span>{inline(line.replace(/^\s*-\s+/, ""), `${i}-${j}`)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={i} className="whitespace-pre-line text-[15px] leading-[1.8] text-[#585858]">
            {inline(trimmed, String(i))}
          </p>
        );
      })}
    </div>
  );
}
