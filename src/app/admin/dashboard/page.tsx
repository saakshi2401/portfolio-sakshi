import { redirect } from "next/navigation";
import { checkSession } from "@/lib/auth";
import DashboardClient from "./DashboardClient";

export default async function AdminDashboardPage() {
  const isAdmin = await checkSession();
  if (!isAdmin) {
    redirect("/admin");
  }

  return <DashboardClient />;
}
