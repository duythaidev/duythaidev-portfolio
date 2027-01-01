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

const HEADING_RE = /^(#{1,3})\s+(.+)$/;
const FENCE_RE = /^```([a-zA-Z0-9_-]*)\s*$/;
const FENCE_END_RE = /^```\s*$/;

export function extractToc(body: string): TocItem[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (FENCE_RE.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = HEADING_RE.exec(trimmed);
    if (!match) continue;
    const label = match[2].trim();
    items.push({ level: match[1].length, label, id: headingId(label) });
  }
  return items;
}

export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

type Block =
  | { kind: "heading"; level: 1 | 2 | 3; label: string }
  | { kind: "code"; lang: string; code: string }
  | { kind: "list"; items: string[]; ordered: boolean }
  | { kind: "quote"; lines: string[] }
  | { kind: "hr" }
  | { kind: "paragraph"; text: string };

function parseBlocks(body: string): Block[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }

    const fence = FENCE_RE.exec(trimmed);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !FENCE_END_RE.test(lines[i].trim())) {
        code.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ kind: "code", lang: fence[1], code: code.join("\n") });
      continue;
    }

    const heading = HEADING_RE.exec(trimmed);
    if (heading) {
      blocks.push({
        kind: "heading",
        level: heading[1].length as 1 | 2 | 3,
        label: heading[2].trim(),
      });
      i++;
      continue;
    }

    if (/^(-{3,}|\*{3,})\s*$/.test(trimmed)) {
      blocks.push({ kind: "hr" });
      i++;
      continue;
    }

    const isBullet = /^\s*-\s+/.test(line);
    const isOrdered = /^\s*\d+\.\s+/.test(line);
    if (isBullet || isOrdered) {
      const pattern = isBullet ? /^\s*-\s+/ : /^\s*\d+\.\s+/;
      const items: string[] = [];
      while (i < lines.length && pattern.test(lines[i])) {
        items.push(lines[i].replace(pattern, ""));
        i++;
      }
      blocks.push({ kind: "list", items, ordered: isOrdered });
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quote.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push({ kind: "quote", lines: quote });
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !FENCE_RE.test(lines[i].trim()) &&
      !HEADING_RE.test(lines[i].trim()) &&
      !/^\s*-\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !lines[i].trim().startsWith("> ")
    ) {
      paragraph.push(lines[i]);
      i++;
    }
    blocks.push({ kind: "paragraph", text: paragraph.join("\n").trim() });
  }
  return blocks;
}

function safeHref(href: string): string {
  return /^(https?:\/\/|mailto:|\/)/i.test(href) ? href : "#";
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={key} className="post-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <a key={key} href={safeHref(link[2])} className="post-link" rel="noreferrer">
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

function renderBlock(block: Block, index: number): ReactNode {
  const key = `b-${index}`;
  if (block.kind === "heading") {
    const id = headingId(block.label);
    if (block.level === 1) {
      return (
        <h2 key={key} id={id} className="post-h2">
          {inline(block.label, key)}
        </h2>
      );
    }
    if (block.level === 2) {
      return (
        <h3 key={key} id={id} className="post-h3">
          {inline(block.label, key)}
        </h3>
      );
    }
    return (
      <h4 key={key} id={id} className="post-h4">
        {inline(block.label, key)}
      </h4>
    );
  }
  if (block.kind === "code") {
    return (
      <div key={key} className="post-code-wrap">
        {block.lang && <span className="post-code-lang">{block.lang}</span>}
        <pre className="post-code">
          <code>{block.code}</code>
        </pre>
      </div>
    );
  }
  if (block.kind === "list") {
    const Tag = block.ordered ? "ol" : "ul";
    return (
      <Tag key={key} className={block.ordered ? "post-list post-ordered" : "post-list"}>
        {block.items.map((item, j) => (
          <li key={`${key}-${j}`}>{inline(item, `${key}-${j}`)}</li>
        ))}
      </Tag>
    );
  }
  if (block.kind === "quote") {
    return (
      <blockquote key={key} className="post-quote">
        {block.lines.map((line, j) => (
          <p key={`${key}-${j}`}>{inline(line, `${key}-${j}`)}</p>
        ))}
      </blockquote>
    );
  }
  if (block.kind === "hr") {
    return <hr key={key} className="post-hr" />;
  }
  return (
    <p key={key} className="post-p">
      {inline(block.text, key)}
    </p>
  );
}

export function PostBody({ body }: { body: string }) {
  return <div className="post-body">{parseBlocks(body).map(renderBlock)}</div>;
}
