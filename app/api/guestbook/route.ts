import { NextResponse } from "next/server";
import { z } from "zod";
import { addGuestbook, listGuestbook, newId, StoreError } from "@/lib/data-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().trim().min(2).max(60),
  message: z.string().trim().min(4).max(600),
  website: z.string().max(0).optional(),
});

export async function GET() {
  try {
    const rows = await listGuestbook();
    return NextResponse.json(rows.slice(-40).reverse());
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không đọc được sổ lưu bút." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Tên 2-60 ký tự, lời nhắn 4-600 ký tự." }, { status: 400 });
  }

  try {
    const saved = await addGuestbook({
      id: newId(),
      name: parsed.data.name,
      message: parsed.data.message,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    const status = error instanceof StoreError ? error.status : 500;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không lưu được lời nhắn." },
      { status },
    );
  }
}
