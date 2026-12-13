import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLotteryArticle, LOTTERIES } from "@/lib/lotteries";
import { LotteryDetail } from "../_components/lottery-detail";

export function generateStaticParams() {
  return LOTTERIES.map((lottery) => ({ slug: lottery.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lottery = LOTTERIES.find((item) => item.slug === slug);
  if (!lottery) return { title: "Loteria não encontrada | Raffle" };
  return {
    title: `Resultado ${lottery.name} | Raffle`,
    description: `Detalhes do concurso mais recente, números e premiações ${getLotteryArticle(lottery)} ${lottery.name}.`,
  };
}

export default async function LotteryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!LOTTERIES.some((lottery) => lottery.slug === slug)) notFound();
  return <LotteryDetail slug={slug} />;
}
