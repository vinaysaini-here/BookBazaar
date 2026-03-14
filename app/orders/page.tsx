import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OrderHistory } from "@/components/order-history";
import { auth } from "@/lib/auth";
import { getOrderItems, getOrdersForBuyer } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Orders"
};

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const orders = await getOrdersForBuyer(session.user.id);
  const orderItems = await getOrderItems(
    orders.map((order) => (order as { _id: { toString(): string } })._id.toString())
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <OrderHistory orders={orders} items={orderItems} />
    </div>
  );
}
