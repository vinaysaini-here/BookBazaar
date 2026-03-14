import Link from "next/link";
import { deleteProductAction } from "@/actions/seller";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";

export function SellerDashboardTable({ products }: { products: any[] }) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl">Listings</h2>
          <p className="mt-2 text-sm text-muted">Review inventory, pricing, and publication status.</p>
        </div>
        <Button asChild variant="secondary">
          <Link href="/seller/listings/new">New product</Link>
        </Button>
      </div>
      <div className="mt-6 space-y-4">
        {products.map((product) => (
          <div
            key={product._id.toString()}
            className="flex flex-col gap-4 rounded-3xl border border-border p-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="font-medium">{product.title}</p>
              <p className="mt-1 text-sm text-muted">
                {(product.category as { name?: string }).name} • {product.type}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge>{product.status}</Badge>
              <span className="text-sm font-medium">{currency(product.price)}</span>
              <form action={deleteProductAction.bind(null, product._id.toString())}>
                <Button type="submit" variant="destructive" size="sm">
                  Delete
                </Button>
              </form>
            </div>
          </div>
        ))}
        {!products.length ? <p className="text-sm text-muted">No listings yet.</p> : null}
      </div>
    </Card>
  );
}
