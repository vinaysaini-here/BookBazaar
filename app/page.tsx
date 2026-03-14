import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, ShoppingBag, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { getFeaturedProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="pb-20">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-10 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-16">
        <div className="space-y-8">
          <Badge>Buy books. Sell notes. Build academic momentum.</Badge>
          <div className="space-y-5">
            <h1 className="max-w-3xl font-serif text-5xl leading-tight tracking-tight text-foreground md:text-6xl">
              A focused marketplace for books, notes, and trusted student sellers.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              Book Bazaar helps readers discover quality books and study materials while giving sellers
              a clean dashboard to list products, manage orders, and grow reputation.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/explore">
                Explore Marketplace
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/seller/dashboard">Start Selling</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-5">
              <ShoppingBag className="mb-3 size-5 text-primary" />
              <p className="font-medium">Unified marketplace</p>
              <p className="mt-2 text-sm text-muted">Physical books, digital books, and academic notes.</p>
            </Card>
            <Card className="p-5">
              <Star className="mb-3 size-5 text-primary" />
              <p className="font-medium">Seller reputation</p>
              <p className="mt-2 text-sm text-muted">Ratings and reviews surface reliable listings.</p>
            </Card>
            <Card className="p-5">
              <ShieldCheck className="mb-3 size-5 text-primary" />
              <p className="font-medium">Built for scale</p>
              <p className="mt-2 text-sm text-muted">Production-ready architecture with auth and MongoDB.</p>
            </Card>
          </div>
        </div>
        <Card className="overflow-hidden p-0">
          <div className="relative h-[480px]">
            <Image
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80"
              alt="Stack of books on a desk"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[24px] bg-white/88 p-5 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.2em] text-muted">Featured this week</p>
              <p className="mt-2 font-serif text-2xl">Curated learning materials from verified sellers</p>
            </div>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <SectionHeading
          eyebrow="Featured"
          title="Trending in the marketplace"
          description="Fresh listings across textbooks, exam prep, and downloadable notes."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id.toString()} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
