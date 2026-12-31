import "server-only";
import { createHash } from "node:crypto";
import { Communicate } from "edge-tts-universal";
import { detectLanguage } from "./prompt";

const VOICE_BY_LANG = {
  vi: "vi-VN-NamMinhNeural",
  en: "en-US-GuyNeural",
} as const;

const MAX_CACHE = 64;
const MAX_TEXT = 600;
const TIMEOUT_MS = 12_000;

const audioCache = new Map<string, Buffer>();
let queue: Promise<unknown> = Promise.resolve();

/** Serialize synthesis to stay within Microsoft's free-tier rate limits. */
function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const next = queue.then(job, job);
  queue = next.catch(() => undefined);
  return next;
}

/** Split a stream of text deltas into speakable sentences. */
export class SentenceBuffer {
  private buffer = "";

  push(delta: string): string[] {
    this.buffer += delta;
    const out: string[] = [];
    while (true) {
      const match = /[.!?。！？\n]/.exec(this.buffer);
      if (!match) break;
      const end = match.index + 1;
      const sentence = this.buffer.slice(0, end).trim();
      this.buffer = this.buffer.slice(end);
      if (sentence.length >= 2) out.push(sentence);
    }
    if (this.buffer.length >= MAX_TEXT) {
      out.push(this.buffer.trim());
      this.buffer = "";
    }
    return out;
  }

  flush(): string[] {
    const tail = this.buffer.trim();
    this.buffer = "";
    return tail ? [tail] : [];
  }
}

async function synthesizeOnce(text: string, lang: "vi" | "en"): Promise<Buffer> {
  const voice = VOICE_BY_LANG[lang];
  const communicate = new Communicate(text, {
    voice,
    rate: "+5%",
    connectionTimeout: TIMEOUT_MS,
  });
  const chunks: Buffer[] = [];
  for await (const chunk of communicate.stream()) {
    if (chunk.type === "audio" && chunk.data) chunks.push(Buffer.from(chunk.data));
  }
  return Buffer.concat(chunks);
}

/** Text to MP3 with an in-memory LRU cache and serialized queue. */
export function textToSpeech(text: string, lang = detectLanguage(text)): Promise<Buffer> {
  const clean = text.trim();
  if (!clean) return Promise.resolve(Buffer.alloc(0));

  const key = createHash("sha256").update(`${lang}:${clean}`).digest("hex");
  const cached = audioCache.get(key);
  if (cached) return Promise.resolve(cached);

  return enqueue(async () => {
    const hit = audioCache.get(key);
    if (hit) return hit;

    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const audio = await synthesizeOnce(clean, lang);
        if (audio.length > 0) {
          audioCache.set(key, audio);
          if (audioCache.size > MAX_CACHE) {
            const oldest = audioCache.keys().next().value;
            if (oldest) audioCache.delete(oldest);
          }
          return audio;
        }
      } catch (error) {
        lastError = error;
      }
      if (attempt === 0) await new Promise((r) => setTimeout(r, 400));
    }
    throw lastError instanceof Error ? lastError : new Error("TTS failed");
  });
}
