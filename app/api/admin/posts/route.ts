import { NextResponse } from "next/server";
import { deletePost, listPosts, savePost, StoreError } from "@/lib/data-store";
import { postSchema } from "@/lib/post-schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(request: Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  return request.headers.get("x-admin-token") === expected;
}

function deny(): NextResponse {
  return NextResponse.json(
    { error: "Mã truy cập không đúng." },
    { status: 401 },
  );
}

export async function GET(request: Request) {
  if (!authorized(request)) return deny();
  try {
    return NextResponse.json(await listPosts(false));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không đọc được bài viết." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  if (!authorized(request)) return deny();
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }
  const parsed = postSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Bài viết không hợp lệ." },
      { status: 400 },
    );
  }
  try {
    return NextResponse.json(await savePost(parsed.data));
  } catch (error) {
    const status = error instanceof StoreError ? error.status : 500;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không lưu được bài viết." },
      { status },
    );
  }
}

export async function DELETE(request: Request) {
  if (!authorized(request)) return deny();
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "Thiếu slug." }, { status: 400 });
  try {
    await deletePost(slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không xoá được bài viết." },
      { status: 500 },
    );
  }
}
