"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { SessionUser } from "@/types";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { currency } from "@/lib/utils";

export function CheckoutClient({ user }: { user: SessionUser }) {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);

    const payload = {
      items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      shippingAddress: {
        fullName: String(formData.get("fullName")),
        email: String(formData.get("email")),
        line1: String(formData.get("line1")),
        city: String(formData.get("city")),
        state: String(formData.get("state")),
        postalCode: String(formData.get("postalCode")),
        country: String(formData.get("country"))
      }
    };

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setPending(false);

    if (!response.ok) {
      toast.error("Checkout failed");
      return;
    }

    clearCart();
    toast.success("Order placed");
    router.push("/orders");
    router.refresh();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <h1 className="font-serif text-4xl">Checkout</h1>
        <form action={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" name="fullName" defaultValue={user.name} required />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" defaultValue={user.email} required />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="line1">Address</Label>
            <Input id="line1" name="line1" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" name="city" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">State</Label>
            <Input id="state" name="state" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="postalCode">Postal code</Label>
            <Input id="postalCode" name="postalCode" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Input id="country" name="country" defaultValue="United States" required />
          </div>
          <div className="md:col-span-2">
            <Button type="submit" disabled={pending || !items.length}>
              {pending ? "Processing..." : "Place order"}
            </Button>
          </div>
        </form>
      </Card>
      <Card className="h-fit">
        <h2 className="font-serif text-3xl">Order summary</h2>
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="flex items-center justify-between gap-3 text-sm">
              <span>{item.title}</span>
              <span>{currency(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-border pt-4 font-semibold">
            <span>Total</span>
            <span>{currency(subtotal * 1.05)}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
