import { NextResponse } from "next/server";
import {
  chatSchema,
  cleanSpokenText,
  llmConfig,
  openLlmStream,
  parseSseDeltas,
} from "@/lib/agent/llm";
import { detectLanguage, sanitizeOutput } from "@/lib/agent/prompt";
import { SentenceBuffer, textToSpeech } from "@/lib/agent/speech";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SSE_HEADERS = {
  "content-type": "text/event-stream; charset=utf-8",
  "cache-control": "no-cache, no-transform",
  connection: "keep-alive",
  "x-accel-buffering": "no",
};

export async function POST(request: Request) {
  if (!llmConfig().ready) {
    return NextResponse.json(
      { error: "Chat chưa được cấu hình. Cần LLM_BASE_URL, LLM_API_KEY và LLM_MODEL." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const parsed = chatSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Tin nhắn quá dài hoặc quá nhiều lượt." }, { status: 400 });
  }

  const abort = new AbortController();
  const onAbort = () => abort.abort();
  request.signal.addEventListener("abort", onAbort);

  let upstream: Response;
  let marker: string;
  try {
    ({ upstream, marker } = await openLlmStream(parsed.data.messages, abort.signal));
  } catch {
    request.signal.removeEventListener("abort", onAbort);
    return NextResponse.json({ error: "Không kết nối được nhà cung cấp LLM." }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const detail = (await upstream.text().catch(() => "")).slice(0, 300);
    request.signal.removeEventListener("abort", onAbort);
    return NextResponse.json(
      { error: `LLM từ chối yêu cầu (${upstream.status}). ${detail}` },
      { status: 502 },
    );
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let closed = false;
      const send = (value: unknown) => {
        if (closed) return;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(value)}\n\n`));
      };

      const reader = upstream.body!.getReader();
      const decoder = new TextDecoder();
      const sentences = new SentenceBuffer();
      let buffer = "";
      let answer = "";
      let ttsFailed = false;
      // Chain audio in spoken order while synthesis runs alongside the LLM stream.
      let audioChain: Promise<void> = Promise.resolve();

      const speak = (raw: string) => {
        const spoken = cleanSpokenText(raw, marker);
        if (!spoken || abort.signal.aborted) return;
        const lang = detectLanguage(spoken);
        audioChain = audioChain.then(async () => {
          if (abort.signal.aborted) return;
          try {
            const mp3 = await textToSpeech(spoken, lang);
            if (mp3.length > 0) {
              send({ audio: mp3.toString("base64"), text: spoken });
            }
          } catch {
            ttsFailed = true;
          }
        });
      };

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const { deltas, rest, done: sseDone } = parseSseDeltas(buffer);
          buffer = rest;
          for (const delta of deltas) {
            const safe = sanitizeOutput(delta, marker);
            answer += safe;
            send({ delta: safe });
            for (const sentence of sentences.push(safe)) speak(sentence);
          }
          if (sseDone) break;
        }
        for (const sentence of sentences.flush()) speak(sentence);
        await audioChain;
        send({ done: true, ttsFailed, fallback: ttsFailed ? answer : undefined });
      } catch (error) {
        if (!abort.signal.aborted) {
          send({ error: error instanceof Error ? error.message : "Stream bị ngắt." });
        }
      } finally {
        closed = true;
        controller.close();
        void upstream.body?.cancel();
        request.signal.removeEventListener("abort", onAbort);
      }
    },
    cancel() {
      abort.abort();
      void upstream.body?.cancel();
      request.signal.removeEventListener("abort", onAbort);
    },
  });

  return new Response(stream, { headers: SSE_HEADERS });
}
