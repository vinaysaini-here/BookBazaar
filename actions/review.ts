"use server";

import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/database/mongoose";
import { requireAuth } from "@/lib/auth";
import { reviewSchema } from "@/lib/validations";
import { Product, Review, SellerProfile } from "@/models";

export async function createReviewAction(formData: FormData) {
  const session = await requireAuth();
  await connectToDatabase();

  const parsed = reviewSchema.parse({
    productId: formData.get("productId"),
    rating: formData.get("rating"),
    comment: formData.get("comment")
  });

  const product = await Product.findById(parsed.productId);

  if (!product) {
    throw new Error("Product not found");
  }

  await Review.create({
    product: product._id,
    sellerProfile: product.sellerProfile,
    reviewer: session.user.id,
    rating: parsed.rating,
    comment: parsed.comment
  });

  const reviews = await Review.find({ product: product._id });
  const ratingAverage =
    reviews.reduce((sum, review) => sum + review.rating, 0) / (reviews.length || 1);

  await Product.findByIdAndUpdate(product._id, {
    ratingAverage,
    ratingsCount: reviews.length
  });

  const sellerReviews = await Review.find({ sellerProfile: product.sellerProfile });
  await SellerProfile.findByIdAndUpdate(product.sellerProfile, {
    ratingAverage:
      sellerReviews.reduce((sum, review) => sum + review.rating, 0) / (sellerReviews.length || 1),
    ratingsCount: sellerReviews.length
  });

  revalidatePath(`/products/${product.slug}`);
}
