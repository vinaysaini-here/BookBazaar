import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Book Bazaar",
  description:
    "A modern marketplace for buying and selling books, ebooks, and study notes."
};

export const mainNav: NavItem[] = [
  { label: "Explore", href: "/explore" },
  { label: "Sell", href: "/seller/dashboard" },
  { label: "Orders", href: "/orders" },
  { label: "Admin", href: "/admin" }
];

export const noteCategories = [
  "Physics",
  "Chemistry",
  "Maths",
  "Engineering",
  "Medical",
  "Humanities",
  "Computer Science"
];
