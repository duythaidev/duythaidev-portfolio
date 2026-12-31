import { NextResponse } from "next/server";
import { listPosts } from "@/lib/data-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await listPosts(true));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không đọc được bài viết." },
      { status: 500 },
    );
  }
}
