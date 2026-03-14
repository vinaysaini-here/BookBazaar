"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/types";

export function AddToCartButton({ item }: { item: CartItem }) {
  const { addItem } = useCart();

  return (
    <Button size="lg" onClick={() => addItem(item)}>
      <ShoppingCart className="mr-2 size-4" />
      Add to cart
    </Button>
  );
}
