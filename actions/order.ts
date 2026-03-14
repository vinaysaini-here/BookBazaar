"use server";

import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/database/mongoose";
import { requireAuth } from "@/lib/auth";
import { checkoutSchema } from "@/lib/validations";
import { Order, OrderItem, Product } from "@/models";

export async function createOrderAction(payload: unknown) {
  const session = await requireAuth();
  await connectToDatabase();

  const parsed = checkoutSchema.parse(payload);
  const products = await Product.find({
    _id: { $in: parsed.items.map((item) => item.productId) },
    status: "published"
  });

  const subtotal = parsed.items.reduce((sum, item) => {
    const product = products.find((entry) => entry._id.toString() === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);

  const platformFee = Number((subtotal * 0.05).toFixed(2));
  const order = await Order.create({
    buyer: session.user.id,
    subtotal,
    platformFee,
    total: subtotal + platformFee,
    status: "paid",
    shippingAddress: parsed.shippingAddress
  });

  const items = await Promise.all(
    parsed.items.map(async (item) => {
      const product = products.find((entry) => entry._id.toString() === item.productId);

      if (!product) {
        throw new Error("Product missing during checkout");
      }

      return OrderItem.create({
        order: order._id,
        product: product._id,
        seller: product.seller,
        unitPrice: product.price,
        quantity: item.quantity,
        titleSnapshot: product.title,
        coverSnapshot: product.coverImage,
        productType: product.type,
        digitalFileUrl: product.digitalFileUrl
      });
    })
  );

  order.items = items.map((item) => item._id);
  await order.save();

  revalidatePath("/orders");
  return { success: true, orderId: order._id.toString() };
}
