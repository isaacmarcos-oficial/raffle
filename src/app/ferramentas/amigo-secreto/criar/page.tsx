"use client"
import { CreateDrawForm } from "../_components/create-draw-form"
import { DrawToolLayout } from "@/components/tools/draw-tool-layout";
import { getQuickToolBySlug } from "@/lib/quick-tools";
import { useDrawAnimation } from "@/components/tools/use-draw-animation";

export default function CreatePage() {
  const tool = getQuickToolBySlug("amigo-secreto");
  const { animating } = useDrawAnimation();

  if (!tool) {
    return <div>Ferramenta não encontrada.</div>;
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={null}
      resultHeading="Resultado do lançamento"
      animating={animating}
      animationMessage="A moeda está no ar…"
    >
      <div className=" mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">Criar Novo Amigo Secreto</h1>
          <p className="text-muted-foreground text-lg">Preencha os detalhes para configurar seu sorteio.</p>
        </div>

        <CreateDrawForm />
      </div>
    </DrawToolLayout>
  )
}