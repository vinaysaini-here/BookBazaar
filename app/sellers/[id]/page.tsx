import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { SellerProfileSummary } from "@/components/seller-profile-summary";
import { getSellerProfileById } from "@/lib/data";

export const dynamic = "force-dynamic";

interface SellerPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: SellerPageProps): Promise<Metadata> {
  const seller = await getSellerProfileById(params.id);

  return {
    title: seller ? `${seller.profile.displayName} | Seller` : "Seller not found"
  };
}

export default async function SellerProfilePage({ params }: SellerPageProps) {
  const seller = await getSellerProfileById(params.id);

  if (!seller) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <SellerProfileSummary seller={seller.profile} reviews={seller.reviews} />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {seller.products.map((product) => (
          <ProductCard key={product._id.toString()} product={product} />
        ))}
      </div>
    </div>
  );
}
