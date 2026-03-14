import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProductForm } from "@/components/product-form";
import { auth } from "@/lib/auth";
import { getCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Listing"
};

export default async function AddListingPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">Create Listing</p>
        <h1 className="mt-2 font-serif text-4xl">Add a book or study note</h1>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
