import { NextResponse } from "next/server";
import { z } from "zod";
import { detectLanguage } from "@/lib/agent/prompt";
import { textToSpeech } from "@/lib/agent/speech";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  text: z.string().trim().min(1).max(600),
  lang: z.enum(["vi", "en"]).optional(),
});

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Văn bản quá dài hoặc trống." }, { status: 400 });
  }

  try {
    const audio = await textToSpeech(
      parsed.data.text,
      parsed.data.lang ?? detectLanguage(parsed.data.text),
    );
    return new Response(new Uint8Array(audio), {
      headers: {
        "content-type": "audio/mpeg",
        "cache-control": "public, max-age=86400",
        "x-accel-buffering": "no",
      },
    });
  } catch {
    return NextResponse.json({ error: "Không tạo được giọng nói. Thử lại sau." }, { status: 502 });
  }
}
