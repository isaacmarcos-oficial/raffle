import type { Metadata } from "next";
import { DashboardOverview } from "./_components/dashboard-overview";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Dashboard | Raffle",
  description: "Organize rifas, bingos, sorteios e outras campanhas no painel Raffle.",
};

export const instant = false;

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/entrar");
  }

  return <DashboardOverview session={session} />;
}
