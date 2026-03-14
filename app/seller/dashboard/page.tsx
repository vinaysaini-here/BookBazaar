import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardAnalytics } from "@/components/dashboard-analytics";
import { SellerDashboardTable } from "@/components/seller-dashboard-table";
import { SellerProfileForm } from "@/components/seller-profile-form";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { getSellerDashboardData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seller Dashboard"
};

export default async function SellerDashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const data = await getSellerDashboardData(session.user.id, session.user.sellerProfileId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-muted">Seller Workspace</p>
          <h1 className="mt-2 font-serif text-4xl">Manage your storefront</h1>
        </div>
        <Button asChild>
          <Link href="/seller/listings/new">Add new listing</Link>
        </Button>
      </div>
      <DashboardAnalytics analytics={data.analytics} />
      <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SellerProfileForm profile={data.profile} />
        <SellerDashboardTable products={data.products} />
      </div>
    </div>
  );
}
