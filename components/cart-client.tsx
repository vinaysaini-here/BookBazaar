"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { currency } from "@/lib/utils";

export function CartClient() {
  const { items, removeItem, subtotal } = useCart();

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <h1 className="font-serif text-4xl">Shopping cart</h1>
        {items.map((item) => (
          <Card key={item.productId} className="flex flex-col gap-4 md:flex-row">
            <div className="relative h-36 w-full overflow-hidden rounded-3xl md:w-28">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.sellerName}</p>
              <p className="mt-3 text-sm font-medium">{currency(item.price)}</p>
            </div>
            <Button variant="secondary" onClick={() => removeItem(item.productId)}>
              Remove
            </Button>
          </Card>
        ))}
        {!items.length ? <p className="text-sm text-muted">Your cart is empty.</p> : null}
      </div>
      <Card className="h-fit">
        <h2 className="font-serif text-3xl">Summary</h2>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span>{currency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Platform fee</span>
            <span>{currency(subtotal * 0.05)}</span>
          </div>
          <div className="flex items-center justify-between font-semibold">
            <span>Total</span>
            <span>{currency(subtotal * 1.05)}</span>
          </div>
        </div>
        <Button asChild className="mt-6 w-full" disabled={!items.length}>
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
      </Card>
    </div>
  );
}
