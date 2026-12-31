import "server-only";
import { z } from "zod";
import { buildAgentPrompt, sanitizeOutput, sanitizeUserInput } from "./prompt";

export const chatSchema = z.object({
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

export type ChatMessage = z.infer<typeof chatSchema>["messages"][number];

export function llmConfig() {
  const base = (process.env.LLM_BASE_URL ?? "").replace(/\/$/, "");
  const key = process.env.LLM_API_KEY ?? "";
  const model = process.env.LLM_MODEL ?? "";
  return { base, key, model, ready: Boolean(base && key && model) };
}

/** Open the LLM SSE stream and return it alongside this request's datamarking token. */
export async function openLlmStream(
  messages: ChatMessage[],
  signal?: AbortSignal,
): Promise<{ upstream: Response; marker: string }> {
  const { base, key, model } = llmConfig();
  const { system, marker } = buildAgentPrompt();
  const safeMessages = messages.map((m) => ({
    role: m.role,
    content: m.role === "user" ? sanitizeUserInput(m.content) : m.content,
  }));

  const upstream = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      temperature: 0.2,
      max_tokens: 500,
      messages: [{ role: "system", content: system }, ...safeMessages],
    }),
    signal,
  });

  return { upstream, marker };
}

/** Parse an OpenAI-style SSE buffer into text deltas. */
export function parseSseDeltas(buffer: string): { deltas: string[]; rest: string; done: boolean } {
  const lines = buffer.split("\n");
  const rest = lines.pop() ?? "";
  const deltas: string[] = [];
  let done = false;

  for (const line of lines) {
    const raw = line.trim();
    if (!raw.startsWith("data:")) continue;
    const data = raw.slice(5).trim();
    if (!data || data === "[DONE]") {
      done = true;
      continue;
    }
    try {
      const json = JSON.parse(data) as {
        choices?: Array<{ delta?: { content?: string } }>;
      };
      const delta = json.choices?.[0]?.delta?.content;
      if (delta) deltas.push(delta);
    } catch {
      // Ignore malformed keep-alive frames.
    }
  }

  return { deltas, rest, done };
}

/** Strip TTS-unfriendly markup and guard against prompt/marker leakage. */
export function cleanSpokenText(text: string, marker: string): string {
  return sanitizeOutput(text, marker)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s*[-•]\s+/gm, "")
    .replace(/[#*_`>[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
