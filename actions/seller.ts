"use server";

import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/database/mongoose";
import { requireAuth } from "@/lib/auth";
import { sellerProfileSchema } from "@/lib/validations";
import { SellerProfile, User } from "@/models";

export async function upsertSellerProfileAction(formData: FormData) {
  const session = await requireAuth();
  await connectToDatabase();

  const parsed = sellerProfileSchema.parse({
    displayName: formData.get("displayName"),
    bio: formData.get("bio"),
    profileImage: formData.get("profileImage"),
    expertise: String(formData.get("expertise") ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean)
  });

  const profile = await SellerProfile.findOneAndUpdate(
    { user: session.user.id },
    parsed,
    { upsert: true, new: true }
  );

  const nextRoles = new Set<string>();
  const marketRole = session.user.roles.includes("buyer") ? "both" : "seller";
  nextRoles.add(marketRole);
  if (session.user.roles.includes("admin")) {
    nextRoles.add("admin");
  }

  await User.findByIdAndUpdate(session.user.id, {
    sellerProfile: profile._id,
    roles: Array.from(nextRoles)
  });

  revalidatePath("/seller/dashboard");
}

export async function deleteProductAction(productId: string) {
  const { session } = await import("@/lib/auth").then((mod) => mod.requireSeller());
  const { Product } = await import("@/models");

  await connectToDatabase();
  await Product.deleteOne({ _id: productId, seller: session.user.id });
  revalidatePath("/seller/dashboard");
}
