"use client";

import { Toaster } from "sonner";
import { SessionProvider } from "@/components/providers/session-provider";
import { CartProvider } from "@/hooks/use-cart";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        {children}
        <Toaster position="top-right" richColors />
      </CartProvider>
    </SessionProvider>
  );
}
