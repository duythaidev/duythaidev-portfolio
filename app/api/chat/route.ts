import { NextResponse } from "next/server";
import { chatSchema, llmConfig, openLlmStream, parseSseDeltas } from "@/lib/agent/llm";
import { sanitizeOutput } from "@/lib/agent/prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

  let upstream: Response;
  let marker: string;
  try {
    ({ upstream, marker } = await openLlmStream(parsed.data.messages, request.signal));
  } catch {
    return NextResponse.json({ error: "Không kết nối được nhà cung cấp LLM." }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const detail = (await upstream.text().catch(() => "")).slice(0, 300);
    return NextResponse.json(
      { error: `LLM từ chối yêu cầu (${upstream.status}). ${detail}` },
      { status: 502 },
    );
  }
  const body = upstream.body;

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      const send = (value: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(value)}\n\n`));

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const { deltas, rest, done: sseDone } = parseSseDeltas(buffer);
          buffer = rest;
          for (const delta of deltas) send({ delta: sanitizeOutput(delta, marker) });
          if (sseDone) break;
        }
        send({ done: true });
      } catch (error) {
        if (!request.signal.aborted) {
          send({ error: error instanceof Error ? error.message : "Stream bị ngắt." });
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      void upstream.body?.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
      "x-accel-buffering": "no",
    },
  });
}
