"use client"
import { DrawToolLayout } from "@/components/tools/draw-tool-layout"
import { useDrawAnimation } from "@/components/tools/use-draw-animation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getQuickToolBySlug, QuickTool } from "@/lib/quick-tools"
import { Gift, Users, Sparkles } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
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
      <div className="flex flex-col items-center text-center space-y-8 ">
        <Badge variant="secondary" className="inline-flex items-center gap-2 p-4">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Não é necessário fazer login.</span>
        </Badge>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">
          Organize seu Amigo Secreto em segundos
        </h1>

        <p className="text-xl text-muted-foreground text-balance leading-relaxed">
          Crie um sorteio, compartilhe os códigos de acesso com os participantes e deixe a mágica acontecer. Sem contas, sem complicações, apenas a pura alegria de presentear.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/ferramentas/amigo-secreto/criar" className="flex-1 sm:flex-initial">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto text-lg px-8">
              Criar novo sorteio
            </Button>
          </Link>
          <Link href="/ferramentas/amigo-secreto/acesso/criador" className="flex-1 sm:flex-initial">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto text-lg px-8">
              Acesso do Criador
            </Button>
          </Link>
          <Link href="/access" className="flex-1 sm:flex-initial">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto text-lg px-8">
              Acesso do participante
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 w-full ">
          {[
            { Icon: Gift, title: 'Configure', description: 'Configure seu Amigo Secreto com título, valor definido, data e local.', },
            { Icon: Users, title: 'Adicionar', description: 'Compartilhe códigos de acesso exclusivos com cada participante - sem necessidade de inscrição.', },
            { Icon: Sparkles, title: 'Sorteie', description: 'Deixe o algoritmo encontrar a combinação ideal para todos e revelar as atribuições instantaneamente.', },
          ].map((feature, index) => (
            <Card className="border-2" key={index}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="flex size-8 bg-green-soft rounded-lg items-center justify-center">
                    <feature.Icon className="size-4 text-green-900" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </div>
                <CardDescription className="leading-relaxed text-left">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </DrawToolLayout>
  )
}