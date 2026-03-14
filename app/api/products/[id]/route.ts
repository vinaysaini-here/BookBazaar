import { NextResponse } from "next/server";
import { connectToDatabase } from "@/database/mongoose";
import { auth } from "@/lib/auth";
import { productSchema } from "@/lib/validations";
import { Product } from "@/models";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  await connectToDatabase();
  const product = await Product.findById(params.id)
    .populate("category")
    .populate("sellerProfile")
    .populate("seller")
    .lean();

  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectToDatabase();
  const parsed = productSchema.partial().parse(await request.json());

  const product = await Product.findOneAndUpdate(
    { _id: params.id, seller: session.user.id },
    parsed,
    { new: true }
  );

  return NextResponse.json({ product });
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectToDatabase();
  await Product.deleteOne({ _id: params.id, seller: session.user.id });

  return NextResponse.json({ success: true });
}
