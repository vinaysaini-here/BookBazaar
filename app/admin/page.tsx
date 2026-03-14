import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { auth } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard"
};

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (!session.user.roles.includes("admin")) {
    redirect("/");
  }

  const data = await getAdminDashboardData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <AdminDashboard data={data} />
    </div>
  );
}
