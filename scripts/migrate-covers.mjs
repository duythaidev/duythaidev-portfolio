import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const nodeRequire = createRequire(import.meta.url);

const envFile = readFileSync(".env.local", "utf8");
for (const line of envFile.split(/\r?\n/)) {
  const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
  if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
}

const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
if (!cloudName || !apiKey || !apiSecret) {
  console.error("Thiếu CLOUDINARY_CLOUD_NAME / API_KEY / API_SECRET trong .env.local");
  process.exit(1);
}

function loadTs(file) {
  const js = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const mod = { exports: {} };
  const localRequire = (id) => (id === "./types" ? {} : nodeRequire(id));
  new Function("require", "module", "exports", "__filename", js)(
    localRequire,
    mod,
    mod.exports,
    file,
  );
  return mod.exports;
}

const { listPosts, savePost } = loadTs("lib/data-store.ts");

function sign(params) {
  const serialized = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1").update(`${serialized}${apiSecret}`).digest("hex");
}

async function uploadLocal(path, publicId) {
  const bytes = readFileSync(`public${path}`);
  const ext = path.split(".").pop()?.toLowerCase();
  const mime =
    ext === "png"
      ? "image/png"
      : ext === "webp"
        ? "image/webp"
        : ext === "avif"
          ? "image/avif"
          : "image/jpeg";
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder: "blog-covers", public_id: publicId, timestamp };
  const body = new FormData();
  body.set("file", `data:${mime};base64,${bytes.toString("base64")}`);
  body.set("api_key", apiKey);
  body.set("timestamp", String(timestamp));
  body.set("public_id", publicId);
  body.set("folder", params.folder);
  body.set("signature", sign(params));

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message ?? `HTTP ${response.status}`);
  return data.secure_url;
}

const posts = await listPosts(false);
const targets = posts.filter((p) => p.coverImage?.startsWith("/"));
if (targets.length > 0) {
  for (const post of targets) {
    const publicId = `post-${post.slug}`.replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 80);
    const url = await uploadLocal(post.coverImage, publicId);
    await savePost({ ...post, coverImage: url });
    console.log(`${post.slug}: ${post.coverImage} -> ${url}`);
  }
} else {
  console.log("Không còn ảnh bìa local cần upload.");
}

const currentPosts = await listPosts(false);
const cloudByGroup = new Map();
for (const p of currentPosts) {
  if (p.coverImage?.startsWith("http") && p.translationGroup) {
    cloudByGroup.set(p.translationGroup, p.coverImage);
  }
}
for (const file of ["post-blood-language.json", "post-blood-language.en.json"]) {
  try {
    const data = JSON.parse(readFileSync(file, "utf8"));
    let changed = false;
    for (const post of data.posts ?? []) {
      const saved = currentPosts.find((p) => p.slug === post.slug);
      const cloudUrl = saved?.coverImage?.startsWith("http")
        ? saved.coverImage
        : cloudByGroup.get(post.translationGroup);
      if (cloudUrl && post.coverImage !== cloudUrl) {
        post.coverImage = cloudUrl;
        changed = true;
      }
    }
    if (changed) {
      writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
      console.log(`updated ${file}`);
    }
  } catch {
    console.log(`skip ${file}`);
  }
}
