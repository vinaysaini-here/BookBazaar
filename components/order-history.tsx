import Image from "next/image";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { currency } from "@/lib/utils";

export function OrderHistory({ orders, items }: { orders: any[]; items: any[] }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-muted">Purchases</p>
        <h1 className="mt-2 font-serif text-4xl">My orders</h1>
      </div>
      {orders.map((order) => {
        const orderItems = items.filter((item) => item.order.toString() === order._id.toString());

        return (
          <Card key={order._id.toString()}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-medium">Order #{order._id.toString().slice(-6).toUpperCase()}</p>
                <p className="mt-1 text-sm text-muted">
                  {format(new Date(order.createdAt), "MMM d, yyyy")} • {currency(order.total)}
                </p>
              </div>
              <Badge>{order.status}</Badge>
            </div>
            <div className="mt-5 space-y-4">
              {orderItems.map((item) => (
                <div key={item._id.toString()} className="flex flex-col gap-4 md:flex-row md:items-center">
                  <div className="relative h-20 w-full overflow-hidden rounded-2xl md:w-16">
                    <Image src={item.coverSnapshot} alt={item.titleSnapshot} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.titleSnapshot}</p>
                    <p className="text-sm text-muted">
                      {item.productType} • Qty {item.quantity}
                    </p>
                  </div>
                  {item.digitalFileUrl ? (
                    <a
                      href={item.digitalFileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-primary"
                    >
                      Download file
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </Card>
        );
      })}
      {!orders.length ? <p className="text-sm text-muted">You have not placed any orders yet.</p> : null}
    </div>
  );
}
