import { Schema, model, models, type InferSchemaType } from "mongoose";

const productSchema = new Schema(
  {
    seller: { type: Schema.Types.ObjectId, ref: "User", required: true },
    sellerProfile: { type: Schema.Types.ObjectId, ref: "SellerProfile", required: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    type: { type: String, enum: ["book", "notes"], required: true },
    format: { type: String, enum: ["physical", "digital"] },
    coverImage: { type: String, required: true },
    digitalFileUrl: { type: String },
    previewPages: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 1, min: 0 },
    featured: { type: Boolean, default: false },
    ratingAverage: { type: Number, default: 0 },
    ratingsCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "published"
    }
  },
  { timestamps: true }
);

export type ProductDocument = InferSchemaType<typeof productSchema>;
export const Product = models.Product || model("Product", productSchema);
