import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const ROOTS = ["app", "lib", "data", "components/portfolio", "components/blog", "components/seo"];
const FILES = ["middleware.ts"];
const ALLOWED = /^\/\/\s*biome-ignore/;

function collect(dir, out) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) collect(path, out);
    else if (/\.tsx?$/.test(path)) out.push(path);
  }
}

function commentRanges(text, pos, end, leading) {
  const ranges = [];
  let cursor = pos;
  while (cursor < end) {
    const found = leading
      ? ts.getLeadingCommentRanges(text, cursor)
      : ts.getTrailingCommentRanges(text, cursor);
    if (!found?.length) break;
    for (const range of found) {
      if (range.pos >= end) continue;
      ranges.push(range);
      cursor = range.end;
    }
    if (cursor === pos) break;
  }
  return ranges;
}

function scanComments(path, text) {
  const kind = path.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const root = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, kind);
  const ranges = new Map();
  const visit = (node) => {
    for (const range of commentRanges(text, node.getFullStart(), node.getStart(), true)) {
      ranges.set(range.pos, range);
    }
    const trailing = ts.getTrailingCommentRanges(text, node.getEnd());
    for (const range of trailing ?? []) ranges.set(range.pos, range);
    ts.forEachChild(node, visit);
  };
  visit(root);

  const found = [];
  for (const range of ranges.values()) {
    const comment = text.slice(range.pos, range.end);
    if (!ALLOWED.test(comment)) {
      const line = text.slice(0, range.pos).split("\n").length;
      found.push({ line, comment: comment.split("\n")[0] });
    }
  }
  return found.sort((a, b) => a.line - b.line);
}

const targets = [...FILES];
for (const root of ROOTS) collect(root, targets);

const violations = [];
for (const path of targets) {
  const text = readFileSync(path, "utf8");
  for (const { line, comment } of scanComments(path, text)) {
    violations.push(`${path}:${line}: ${comment}`);
  }
}

if (violations.length) {
  console.error("Code comments are not allowed (use // biome-ignore only for suppressions):");
  for (const v of violations) console.error(`  ${v}`);
  process.exit(1);
}
