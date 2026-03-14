import { NextResponse } from "next/server";
import { ensureBaseCategories } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function POST() {
  await ensureBaseCategories();
  return NextResponse.json({ success: true });
}
