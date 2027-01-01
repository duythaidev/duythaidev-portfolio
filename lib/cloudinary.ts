import { createHash } from "node:crypto";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/avif"]);

type CloudinaryEnv = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
};

export type UploadedImage = {
  secureUrl: string;
  publicId: string;
  width: number;
  height: number;
  bytes: number;
};

function readEnv(): CloudinaryEnv | null {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

export function cloudinaryConfigured(): boolean {
  return readEnv() !== null;
}

function sign(params: Record<string, string | number>, apiSecret: string): string {
  const serialized = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1").update(`${serialized}${apiSecret}`).digest("hex");
}

export async function uploadCover(file: File): Promise<UploadedImage> {
  const config = readEnv();
  if (!config) throw new Error("Chưa cấu hình Cloudinary.");
  if (!ALLOWED_TYPES.has(file.type)) throw new Error("Chỉ nhận ảnh PNG, JPEG, WebP hoặc AVIF.");
  if (file.size > MAX_BYTES) throw new Error("Ảnh vượt quá 10 MB.");

  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder: "blog-covers", timestamp };
  const signature = sign(params, config.apiSecret);

  const body = new FormData();
  body.set("file", file, file.name || "cover");
  body.set("api_key", config.apiKey);
  body.set("timestamp", String(timestamp));
  body.set("signature", signature);
  body.set("folder", params.folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`;
  const response = await fetch(endpoint, { method: "POST", body });
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Cloudinary từ chối upload (${response.status}): ${detail.slice(0, 200)}`);
  }

  const data = (await response.json()) as {
    secure_url?: string;
    public_id?: string;
    width?: number;
    height?: number;
    bytes?: number;
  };
  if (!data.secure_url || !data.public_id) throw new Error("Cloudinary không trả về URL ảnh.");

  return {
    secureUrl: data.secure_url,
    publicId: data.public_id,
    width: data.width ?? 1200,
    height: data.height ?? 630,
    bytes: data.bytes ?? file.size,
  };
}
