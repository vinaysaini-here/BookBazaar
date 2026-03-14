"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DashboardAnalytics } from "@/components/dashboard-analytics";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AdminDashboard({ data }: { data: any }) {
  const router = useRouter();

  async function removeProduct(productId: string) {
    const response = await fetch(`/api/admin/products/${productId}`, { method: "DELETE" });

    if (!response.ok) {
      toast.error("Unable to remove product");
      return;
    }

    toast.success("Product removed");
    router.refresh();
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-muted">Administration</p>
        <h1 className="mt-2 font-serif text-4xl">Platform control center</h1>
      </div>
      <DashboardAnalytics
        analytics={{
          totalProducts: data.metrics.products,
          totalRevenue: data.metrics.revenue,
          totalOrders: data.metrics.orders,
          averageRating: data.reviews.length
            ? data.reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / data.reviews.length
            : 0
        }}
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <h2 className="font-serif text-3xl">Users</h2>
          <div className="mt-6 space-y-4">
            {data.users.map((user: any) => (
              <div key={user._id.toString()} className="flex items-center justify-between gap-4 rounded-3xl border border-border p-4">
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted">{user.email}</p>
                </div>
                <Badge>{user.roles.join(", ")}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="font-serif text-3xl">Products</h2>
          <div className="mt-6 space-y-4">
            {data.products.map((product: any) => (
              <div key={product._id.toString()} className="flex items-center justify-between gap-4 rounded-3xl border border-border p-4">
                <div>
                  <p className="font-medium">{product.title}</p>
                  <p className="text-sm text-muted">{product.status}</p>
                </div>
                <Button variant="destructive" size="sm" onClick={() => removeProduct(product._id.toString())}>
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
