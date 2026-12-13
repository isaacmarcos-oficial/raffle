import type { Metadata } from "next";
import { CredentialPage } from "../_components/CredentialPage";

export const metadata: Metadata = {
  title: "Criar conta | Raffle",
  description: "Página demonstrativa de cadastro no Raffle, sem criação real de conta.",
};

export default function CreateAccountPage() {
  return <CredentialPage mode="register" />;
}
