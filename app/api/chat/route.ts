import { NextResponse } from "next/server";
import { z } from "zod";
import { buildAgentSystemPrompt } from "@/lib/agent-context";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(12),
});

export async function POST(request: Request) {
  const base = (process.env.LLM_BASE_URL ?? "").replace(/\/$/, "");
  const key = process.env.LLM_API_KEY ?? "";
  const model = process.env.LLM_MODEL ?? "";

  if (!base || !key || !model) {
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
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Tin nhắn quá dài hoặc quá nhiều lượt." }, { status: 400 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        stream: true,
        temperature: 0.3,
        max_tokens: 700,
        messages: [
          { role: "system", content: buildAgentSystemPrompt() },
          ...parsed.data.messages,
        ],
      }),
      signal: request.signal,
    });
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

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      const send = (value: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(value)}\n\n`));

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const raw = line.trim();
            if (!raw.startsWith("data:")) continue;
            const data = raw.slice(5).trim();
            if (!data || data === "[DONE]") continue;
            try {
              const json = JSON.parse(data) as {
                choices?: Array<{ delta?: { content?: string } }>;
                error?: { message?: string };
              };
              if (json.error) {
                send({ error: json.error.message ?? "LLM lỗi" });
                controller.close();
                return;
              }
              const delta = json.choices?.[0]?.delta?.content;
              if (delta) send({ delta });
            } catch {

            }
          }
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
