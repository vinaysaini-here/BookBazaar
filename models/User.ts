import { Schema, model, models, type InferSchemaType } from "mongoose";
import type { UserRole } from "@/types";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    image: { type: String },
    passwordHash: { type: String },
    roles: {
      type: [String],
      enum: ["buyer", "seller", "both", "admin"] as UserRole[],
      default: ["buyer"]
    },
    sellerProfile: { type: Schema.Types.ObjectId, ref: "SellerProfile" },
    emailVerified: { type: Date }
  },
  { timestamps: true }
);

export type UserDocument = InferSchemaType<typeof userSchema>;
export const User = models.User || model("User", userSchema);
