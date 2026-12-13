import type { Metadata } from "next";
import { CredentialPage } from "../_components/CredentialPage";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Entrar | Raffle",
  description: "Página demonstrativa de acesso ao Raffle, sem autenticação real.",
};

export const instant = false;

export default async function SignInPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return <CredentialPage mode="login" />;
}
