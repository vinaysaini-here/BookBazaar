import type { Metadata } from "next";
import { ProductFiltersBar } from "@/components/product-filters-bar";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import { getCategories, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

interface ExplorePageProps {
  searchParams: {
    page?: string;
    query?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    type?: "book" | "notes";
    format?: "physical" | "digital";
  };
}

export const metadata: Metadata = {
  title: "Explore"
};

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const [categories, productData] = await Promise.all([
    getCategories(),
    getProducts({
      page: Number(searchParams.page ?? 1),
      query: searchParams.query,
      category: searchParams.category,
      minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
      maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
      type: searchParams.type,
      format: searchParams.format
    })
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <SectionHeading
        eyebrow="Marketplace"
        title="Explore books and notes"
        description="Search by topic, filter by format, and compare trusted seller listings."
      />
      <ProductFiltersBar categories={categories} />
      <ProductGrid
        products={productData.products}
        pagination={productData.pagination}
        searchParams={searchParams}
      />
    </div>
  );
}
