import { Schema, model, models, type InferSchemaType } from "mongoose";

const orderItemSchema = new Schema(
  {
    order: { type: Schema.Types.ObjectId, ref: "Order", required: true },
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    seller: { type: Schema.Types.ObjectId, ref: "User", required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    titleSnapshot: { type: String, required: true },
    coverSnapshot: { type: String, required: true },
    productType: { type: String, enum: ["book", "notes"], required: true },
    digitalFileUrl: { type: String }
  },
  { timestamps: true }
);

export type OrderItemDocument = InferSchemaType<typeof orderItemSchema>;
export const OrderItem = models.OrderItem || model("OrderItem", orderItemSchema);
