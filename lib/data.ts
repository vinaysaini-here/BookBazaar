import { connectToDatabase } from "@/database/mongoose";
import { Category, Order, OrderItem, Product, Review, SellerProfile, User } from "@/models";
import type { ProductFilters } from "@/types";

const PRODUCTS_PER_PAGE = 9;

export async function getCategories() {
  await connectToDatabase();
  return (await Category.find().sort({ name: 1 }).lean()) as any[];
}

export async function getFeaturedProducts() {
  await connectToDatabase();
  return (await Product.find({ featured: true, status: "published" })
    .populate("category")
    .populate("sellerProfile")
    .limit(6)
    .sort({ createdAt: -1 })
    .lean()) as any[];
}

export async function getProducts(filters: ProductFilters = {}) {
  await connectToDatabase();

  const page = filters.page ?? 1;
  const query: Record<string, unknown> = { status: "published" };

  if (filters.query) {
    query.$or = [
      { title: { $regex: filters.query, $options: "i" } },
      { description: { $regex: filters.query, $options: "i" } }
    ];
  }

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.type) {
    query.type = filters.type;
  }

  if (filters.format) {
    query.format = filters.format;
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    query.price = {};

    if (filters.minPrice !== undefined) {
      (query.price as Record<string, number>).$gte = filters.minPrice;
    }

    if (filters.maxPrice !== undefined) {
      (query.price as Record<string, number>).$lte = filters.maxPrice;
    }
  }

  const [products, total] = await Promise.all([
    Product.find(query)
      .populate("category")
      .populate("sellerProfile")
      .sort({ featured: -1, createdAt: -1 })
      .skip((page - 1) * PRODUCTS_PER_PAGE)
      .limit(PRODUCTS_PER_PAGE)
      .lean(),
    Product.countDocuments(query)
  ]);

  return {
    products: products as any[],
    pagination: {
      page,
      pageSize: PRODUCTS_PER_PAGE,
      total,
      pages: Math.ceil(total / PRODUCTS_PER_PAGE)
    }
  };
}

export async function getProductBySlug(slug: string) {
  await connectToDatabase();
  return (await Product.findOne({ slug, status: "published" })
    .populate("category")
    .populate("sellerProfile")
    .populate("seller")
    .lean()) as any;
}

export async function getReviewsForProduct(productId: string) {
  await connectToDatabase();
  return (await Review.find({ product: productId })
    .populate("reviewer")
    .sort({ createdAt: -1 })
    .lean()) as any[];
}

export async function getSellerProfileById(id: string) {
  await connectToDatabase();
  const profile = (await SellerProfile.findById(id).populate("user").lean()) as any;

  if (!profile) {
    return null;
  }

  const [products, reviews] = await Promise.all([
    Product.find({ sellerProfile: id, status: "published" })
      .populate("category")
      .sort({ createdAt: -1 })
      .lean(),
    Review.find({ sellerProfile: id }).populate("reviewer").sort({ createdAt: -1 }).lean()
  ]);

  return { profile, products: products as any[], reviews: reviews as any[] };
}

export async function getSellerDashboardData(userId: string, sellerProfileId?: string | null) {
  await connectToDatabase();

  const profile = sellerProfileId
    ? ((await SellerProfile.findById(sellerProfileId).lean()) as any)
    : null;
  const products = sellerProfileId
    ? ((await Product.find({ sellerProfile: sellerProfileId }).populate("category").lean()) as any[])
    : [];
  const orderItems = (await OrderItem.find({ seller: userId }).lean()) as any[];
  const orderIds = [...new Set(orderItems.map((item) => item.order.toString()))];
  const orders = orderIds.length
    ? ((await Order.find({ _id: { $in: orderIds } }).lean()) as any[])
    : [];

  const totalRevenue = orderItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const averageRating =
    products.reduce((sum, product) => sum + (product.ratingAverage ?? 0), 0) / (products.length || 1);

  return {
    profile,
    products,
    analytics: {
      totalProducts: products.length,
      totalRevenue,
      totalOrders: orders.length,
      averageRating: Number(averageRating.toFixed(1))
    }
  };
}

export async function getOrdersForBuyer(userId: string) {
  await connectToDatabase();
  return (await Order.find({ buyer: userId }).sort({ createdAt: -1 }).lean()) as any[];
}

export async function getOrderItems(orderIds: string[]) {
  await connectToDatabase();
  return (await OrderItem.find({ order: { $in: orderIds } }).lean()) as any[];
}

export async function getAdminDashboardData() {
  await connectToDatabase();
  const [users, products, orders, reviews] = await Promise.all([
    User.find().sort({ createdAt: -1 }).lean(),
    Product.find().populate("category").populate("sellerProfile").sort({ createdAt: -1 }).lean(),
    Order.find().sort({ createdAt: -1 }).lean(),
    Review.find().sort({ createdAt: -1 }).lean()
  ]);

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);

  return {
    users: users as any[],
    products: products as any[],
    orders: orders as any[],
    reviews: reviews as any[],
    metrics: {
      revenue,
      users: users.length,
      products: products.length,
      orders: orders.length
    }
  };
}
