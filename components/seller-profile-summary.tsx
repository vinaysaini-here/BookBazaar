import Image from "next/image";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

export function SellerProfileSummary({ seller, reviews }: { seller: any; reviews: any[] }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div className="relative min-h-[240px]">
          <Image
            src={seller.profileImage || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"}
            alt={seller.displayName}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Seller Profile</p>
          <h1 className="mt-2 font-serif text-4xl">{seller.displayName}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{seller.bio}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="rounded-full bg-accent px-4 py-2 text-sm text-primary">
              {seller.booksListed} active listings
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-soft">
              <Star className="size-4 fill-current text-amber-400" />
              {Number(seller.ratingAverage ?? 0).toFixed(1)} from {reviews.length} reviews
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
