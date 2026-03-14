import Image from "next/image";
import Link from "next/link";
import { Download, Package2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";

export function ProductDetails({ product }: { product: any }) {
  const category = product.category as { name?: string };
  const seller = product.sellerProfile as { _id: string; displayName: string; bio?: string };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <Card className="overflow-hidden p-0">
        <div className="relative h-[520px]">
          <Image src={product.coverImage} alt={product.title} fill className="object-cover" />
        </div>
      </Card>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>{category?.name ?? product.type}</Badge>
          {product.format ? <Badge>{product.format}</Badge> : null}
        </div>
        <div>
          <h1 className="font-serif text-5xl tracking-tight">{product.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{product.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-3xl font-semibold">{currency(product.price)}</p>
          <div className="flex items-center gap-1 rounded-full bg-white px-4 py-2 shadow-soft">
            <Star className="size-4 fill-current text-amber-400" />
            <span className="text-sm font-medium">{Number(product.ratingAverage ?? 0).toFixed(1)}</span>
          </div>
        </div>
        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            {product.type === "notes" ? (
              <Download className="size-5 text-primary" />
            ) : (
              <Package2 className="size-5 text-primary" />
            )}
            <div>
              <p className="font-medium">{product.type === "notes" ? "Instant digital delivery" : "Physical or digital availability"}</p>
              <p className="text-sm text-muted">
                {product.type === "notes"
                  ? "Purchased notes remain available for download from your order history."
                  : "Books can be listed as physical or digital editions."}
              </p>
            </div>
          </div>
        </Card>
        <Card className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Seller</p>
          <Link href={`/sellers/${seller._id}`} className="text-xl font-semibold text-primary">
            {seller.displayName}
          </Link>
          <p className="text-sm text-muted">{seller.bio}</p>
        </Card>
      </div>
    </div>
  );
}
