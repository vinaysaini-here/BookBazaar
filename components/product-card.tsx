import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";

export function ProductCard({ product }: { product: any }) {
  const seller = product.sellerProfile as { _id?: string; displayName?: string };
  const category = product.category as { name?: string };

  return (
    <Card className="group overflow-hidden p-0">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative h-72 overflow-hidden">
          <Image
            src={product.coverImage}
            alt={product.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <Badge>{category?.name ?? product.type}</Badge>
            <div className="flex items-center gap-1 text-sm text-muted">
              <Star className="size-4 fill-current text-amber-400" />
              {Number(product.ratingAverage ?? 0).toFixed(1)}
            </div>
          </div>
          <div>
            <h3 className="line-clamp-2 text-xl font-semibold">{product.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-muted">{product.description}</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Seller</p>
              <Link
                href={seller?._id ? `/sellers/${seller._id}` : "#"}
                className="text-sm font-medium text-primary"
              >
                {seller?.displayName ?? "Marketplace Seller"}
              </Link>
            </div>
            <p className="text-lg font-semibold">{currency(product.price)}</p>
          </div>
        </div>
      </Link>
    </Card>
  );
}
