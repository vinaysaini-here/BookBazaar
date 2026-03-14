import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductDetails } from "@/components/product-details";
import { ReviewForm } from "@/components/review-form";
import { ReviewList } from "@/components/review-list";
import { getProductBySlug, getReviewsForProduct } from "@/lib/data";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.title,
    description: product.description.slice(0, 160)
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const reviews = await getReviewsForProduct(product._id.toString());

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <ProductDetails product={product} />
      <div className="mt-6">
        <AddToCartButton
          item={{
            productId: product._id.toString(),
            title: product.title,
            slug: product.slug,
            price: product.price,
            image: product.coverImage,
            type: product.type,
            format: product.format,
            sellerName: (product.sellerProfile as { displayName: string }).displayName,
            quantity: 1
          }}
        />
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <ReviewForm productId={product._id.toString()} />
        <ReviewList reviews={reviews} />
      </div>
    </div>
  );
}
