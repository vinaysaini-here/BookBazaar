import { NextResponse } from "next/server";
import { connectToDatabase } from "@/database/mongoose";
import { requireAdmin } from "@/lib/auth";
import { Product } from "@/models";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  await requireAdmin();
  await connectToDatabase();
  await Product.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
