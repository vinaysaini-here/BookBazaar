import { NextResponse } from "next/server";
import { createReviewAction } from "@/actions/review";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json();
  const formData = new FormData();
  formData.set("productId", body.productId);
  formData.set("rating", String(body.rating));
  formData.set("comment", body.comment);
  await createReviewAction(formData);
  return NextResponse.json({ success: true }, { status: 201 });
}
