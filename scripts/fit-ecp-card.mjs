import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcName = process.argv[2] ?? "ecp-dashboard-v6.webp";
const src = path.join(root, "docs/images", srcName);
const out = path.join(root, "public/projects/ecp.webp");

const meta = await sharp(src).metadata();
const { width, height } = meta;

const targetH = Math.round((width * 3) / 4);
const pad = targetH - height;
const top = Math.floor(pad / 2);

const px = await sharp(src).extract({ left: 2, top: 2, width: 1, height: 1 }).raw().toBuffer();
const bg = { r: px[0], g: px[1], b: px[2], alpha: 1 };

await sharp(src)
  .extend({
    top,
    bottom: pad - top,
    left: 0,
    right: 0,
    background: bg,
  })
  .webp({ quality: 88, effort: 6 })
  .toFile(out);

const after = await sharp(out).metadata();
console.log(
  JSON.stringify({
    src: { width, height, ratio: +(width / height).toFixed(3) },
    pad: { top, bottom: pad - top, bg: `rgb(${bg.r},${bg.g},${bg.b})` },
    out: {
      width: after.width,
      height: after.height,
      ratio: +(after.width / after.height).toFixed(3),
    },
    bytes: (await sharp(out).toBuffer()).length,
  }),
);
