import type { Metadata } from "next";
import { CartClient } from "@/components/cart-client";

export const metadata: Metadata = {
  title: "Cart"
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <CartClient />
    </div>
  );
}
