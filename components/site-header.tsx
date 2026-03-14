import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { auth } from "@/lib/auth";
import { mainNav, siteConfig } from "@/lib/constants";
import { HeaderAuth } from "@/components/header-auth";
import { Button } from "@/components/ui/button";

export async function SiteHeader() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link href="/" className="font-serif text-2xl tracking-tight text-primary">
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-muted hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon">
            <Link href="/cart" aria-label="Cart">
              <ShoppingCart className="size-4" />
            </Link>
          </Button>
          <HeaderAuth session={session} />
        </div>
      </div>
    </header>
  );
}
