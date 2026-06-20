import type { Metadata } from "next";
import { isAuthenticated } from "@/lib/auth";
import { getDashboard } from "@/lib/stats";
import { LoginForm } from "./LoginForm";
import { Dashboard } from "./Dashboard";

// Never index, never cache. Admin traffic is intentionally not logged.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAuthenticated();

  if (!authed) {
    return <LoginForm />;
  }

  const data = await getDashboard();
  return <Dashboard data={data} />;
}
