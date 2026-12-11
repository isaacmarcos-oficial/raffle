
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { QuickDrawTool } from "@/components/tools/quick-draw-tool";
import { getQuickToolBySlug, quickTools } from "@/lib/quick-tools";


type QuickToolPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return quickTools.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: QuickToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getQuickToolBySlug(slug);

  if (!tool) {
    return { title: "Ferramenta não encontrada | Raffle" };
  }

  return {
    title: `${tool.title} grátis e sem cadastro | Raffle`,
    description: tool.description,
  };
}

export default function QuickToolPage({
  params,
}: QuickToolPageProps) {
  return (
    <Suspense fallback={<ToolLoading />}>
      <QuickToolContent params={params} />
    </Suspense>
  );
}

async function QuickToolContent({
  params,
}: QuickToolPageProps) {
  const { slug } = await params;
  const tool = getQuickToolBySlug(slug);

  if (!tool) notFound();

  return <QuickDrawTool tool={tool} />;
}

function ToolLoading() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center justify-center px-6">
      <div className="text-center">
        <div
          className="mx-auto mb-4 size-8 animate-spin rounded-full border-2 border-muted border-t-foreground"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground">
          Preparando ferramenta...
        </p>
      </div>
    </main>
  );
}
