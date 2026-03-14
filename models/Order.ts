import { Schema, model, models, type InferSchemaType } from "mongoose";

const orderSchema = new Schema(
  {
    buyer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [{ type: Schema.Types.ObjectId, ref: "OrderItem" }],
    subtotal: { type: Number, required: true },
    platformFee: { type: Number, required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "paid", "fulfilled", "cancelled"],
      default: "paid"
    },
    shippingAddress: {
      fullName: String,
      email: String,
      line1: String,
      city: String,
      state: String,
      postalCode: String,
      country: String
    }
  },
  { timestamps: true }
);

export type OrderDocument = InferSchemaType<typeof orderSchema>;
export const Order = models.Order || model("Order", orderSchema);
