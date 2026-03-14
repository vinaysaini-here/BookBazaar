import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

interface ProductGridProps {
  products: any[];
  pagination: {
    page: number;
    pages: number;
  };
  searchParams: Record<string, string | undefined>;
}

export function ProductGrid({ products, pagination, searchParams }: ProductGridProps) {
  const createPageUrl = (page: number) => {
    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      }
    });

    params.set("page", String(page));
    return `/explore?${params.toString()}`;
  };

  return (
    <>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id.toString()} product={product} />
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3">
        <Button asChild variant="secondary" disabled={pagination.page <= 1}>
          <Link href={createPageUrl(Math.max(1, pagination.page - 1))}>Previous</Link>
        </Button>
        <span className="text-sm text-muted">
          Page {pagination.page} of {pagination.pages || 1}
        </span>
        <Button asChild variant="secondary" disabled={pagination.page >= pagination.pages}>
          <Link href={createPageUrl(Math.min(pagination.pages || 1, pagination.page + 1))}>Next</Link>
        </Button>
      </div>
    </>
  );
}
