import type { Metadata } from "next";
import { LotteryResults } from "./_components/lottery-results";

export const metadata: Metadata = {
  title: "Resultados das loterias | Raffle",
  description: "Consulte resultados recentes e premiações das Loterias CAIXA no Raffle.",
};

export default function LotteriesPage() {
  return <LotteryResults />;
}
