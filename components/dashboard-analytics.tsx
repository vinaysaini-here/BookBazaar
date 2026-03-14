import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";

export function DashboardAnalytics({ analytics }: { analytics: any }) {
  const cards = [
    { label: "Products", value: analytics.totalProducts },
    { label: "Revenue", value: currency(analytics.totalRevenue) },
    { label: "Orders", value: analytics.totalOrders },
    { label: "Average rating", value: analytics.averageRating.toFixed(1) }
  ];

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label}>
          <p className="text-sm text-muted">{card.label}</p>
          <p className="mt-3 text-3xl font-semibold">{card.value}</p>
        </Card>
      ))}
    </div>
  );
}
