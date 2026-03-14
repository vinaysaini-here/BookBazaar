import { z } from "zod";

export const sellerProfileSchema = z.object({
  displayName: z.string().min(2).max(60),
  bio: z.string().min(20).max(280),
  profileImage: z.string().url().optional().or(z.literal("")),
  expertise: z.array(z.string()).default([])
});

export const productSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(4).max(120),
  slug: z.string().optional(),
  description: z.string().min(40).max(2000),
  type: z.enum(["book", "notes"]),
  format: z.enum(["physical", "digital"]).optional(),
  price: z.coerce.number().min(0),
  stock: z.coerce.number().int().min(0).default(1),
  categoryId: z.string().min(1),
  coverImage: z.string().url().optional().or(z.literal("")),
  digitalFileUrl: z.string().url().optional().or(z.literal("")),
  previewPages: z.array(z.string().url()).default([]),
  featured: z.coerce.boolean().optional(),
  status: z.enum(["draft", "published", "archived"]).default("published")
});

export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.coerce.number().min(1).max(5),
  comment: z.string().min(10).max(500)
});

export const authCredentialsSchema = z.object({
  name: z.string().min(2).max(60).optional(),
  email: z.string().email().transform((value) => value.trim().toLowerCase()),
  password: z.string().min(6).max(100)
});

export const registerSchema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email().transform((value) => value.trim().toLowerCase()),
  password: z.string().min(6).max(100)
});

export const checkoutSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive()
    })
  ),
  shippingAddress: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    line1: z.string().min(5),
    city: z.string().min(2),
    state: z.string().min(2),
    postalCode: z.string().min(3),
    country: z.string().min(2)
  })
});
