import { NextResponse } from "next/server";
import { connectToDatabase } from "@/database/mongoose";
import { auth } from "@/lib/auth";
import { getProducts } from "@/lib/data";
import { productSchema } from "@/lib/validations";
import { Product, SellerProfile, User } from "@/models";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const data = await getProducts({
    page: Number(searchParams.get("page") ?? 1),
    query: searchParams.get("query") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
    maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
    type: (searchParams.get("type") as "book" | "notes" | null) ?? undefined,
    format: (searchParams.get("format") as "physical" | "digital" | null) ?? undefined
  });

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectToDatabase();
  const sellerProfile = await SellerProfile.findOne({ user: session.user.id });

  if (!sellerProfile) {
    return NextResponse.json({ error: "Seller profile required" }, { status: 400 });
  }

  const json = await request.json();
  const parsed = productSchema.parse(json);
  const slug = parsed.slug || slugify(parsed.title);

  const product = await Product.create({
    title: parsed.title,
    description: parsed.description,
    type: parsed.type,
    format: parsed.format,
    price: parsed.price,
    stock: parsed.stock,
    category: parsed.categoryId,
    coverImage: parsed.coverImage || "https://covers.openlibrary.org/b/id/10521270-L.jpg",
    digitalFileUrl: parsed.digitalFileUrl,
    previewPages: parsed.previewPages,
    featured: parsed.featured,
    status: parsed.status,
    slug,
    seller: session.user.id,
    sellerProfile: sellerProfile._id
  });

  await SellerProfile.findByIdAndUpdate(sellerProfile._id, {
    $inc: { booksListed: 1 }
  });

  const nextRoles = new Set<string>();
  nextRoles.add(session.user.roles.includes("buyer") ? "both" : "seller");
  if (session.user.roles.includes("admin")) {
    nextRoles.add("admin");
  }

  await User.findByIdAndUpdate(session.user.id, {
    roles: Array.from(nextRoles)
  });

  return NextResponse.json({ product }, { status: 201 });
}
