import { Schema, model, models, type InferSchemaType } from "mongoose";

const sellerProfileSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    displayName: { type: String, required: true, trim: true },
    profileImage: { type: String },
    bio: { type: String, required: true },
    expertise: [{ type: String }],
    ratingAverage: { type: Number, default: 0 },
    ratingsCount: { type: Number, default: 0 },
    booksListed: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export type SellerProfileDocument = InferSchemaType<typeof sellerProfileSchema>;
export const SellerProfile =
  models.SellerProfile || model("SellerProfile", sellerProfileSchema);
