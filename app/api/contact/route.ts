import { NextResponse } from "next/server";
import { z } from "zod";
import { addContact, newId, StoreError } from "@/lib/data-store";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(10).max(4000),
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
    return NextResponse.json(
      { error: "Kiểm tra lại tên, email và nội dung (tối thiểu 10 ký tự)." },
      { status: 400 },
    );
  }

  try {
    const saved = await addContact({
      id: newId(),
      ...parsed.data,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    const status = error instanceof StoreError ? error.status : 500;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không lưu được tin nhắn." },
      { status },
    );
  }
}
