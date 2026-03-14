import type { Types } from "mongoose";

export type UserRole = "buyer" | "seller" | "both" | "admin";
export type ProductType = "book" | "notes";
export type BookFormat = "physical" | "digital";
export type ProductStatus = "draft" | "published" | "archived";
export type OrderStatus = "pending" | "paid" | "fulfilled" | "cancelled";

export interface NavItem {
  label: string;
  href: string;
}

export interface ProductFilters {
  page?: number;
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  type?: ProductType;
  format?: BookFormat;
}

export interface CartItem {
  productId: string;
  title: string;
  slug: string;
  price: number;
  image: string;
  type: ProductType;
  format?: BookFormat;
  sellerName: string;
  quantity: number;
}

export interface ProductAnalytics {
  totalProducts: number;
  totalRevenue: number;
  totalOrders: number;
  averageRating: number;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  roles: UserRole[];
  sellerProfileId?: string | null;
}

export interface LeanRef {
  _id: Types.ObjectId | string;
}
