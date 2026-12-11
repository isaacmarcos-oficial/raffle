import { notFound } from "next/navigation"
import { getParticipantByCode, getAssignment } from "@/lib/amicus/actions/draw-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Gift, Calendar, MapPin, DollarSign, Sparkles } from "lucide-react"
import { ShareButton } from "../../../_components/share-button"
import { getQuickToolBySlug } from "@/lib/quick-tools"
import { useDrawAnimation } from "@/components/tools/use-draw-animation"
import { DrawToolLayout } from "@/components/tools/draw-tool-layout"

export const instant = false;

export default async function ParticipantPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const participantResult = await getParticipantByCode(code)

  if (participantResult.error || !participantResult.data) {
    notFound()
  }

  const participant = participantResult.data
  const draw = participant.draw

  let assignment = null
  if (draw.status === "active") {
    const assignmentResult = await getAssignment(participant.id)
    assignment = assignmentResult.data
  }

  const tool = getQuickToolBySlug("amigo-secreto");
  // const { animating } = useDrawAnimation();

  if (!tool) {
    return <div>Ferramenta não encontrada.</div>;
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={null}
      resultHeading="Resultado do lançamento"
      // animating={animating}
      animationMessage="A moeda está no ar…"
    >
      <div className=" mx-auto space-y-6">
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-2xl font-bold text-forest">{draw.title}</CardTitle>
                {draw.description && <CardDescription className="text-base mt-2">{draw.description}</CardDescription>}
              </div>
              <ShareButton code={code} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-forest text-lg">
                <Gift className="w-4 h-4" />
                <span>
                  Olá, <strong className="">{participant.name}</strong>!
                </span>
              </div>
              {draw.budget && (
                <div className="flex items-center gap-2 text-forest">
                  <DollarSign className="w-4 h-4" />
                  <span>Valor do prêmio: {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(draw.budget))}</span>
                </div>
              )}
              {draw.exchange_date && (
                <div className="flex items-center gap-2 text-forest">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(draw.exchange_date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                </div>
              )}
              {draw.location && (
                <div className="flex items-center gap-2 text-forest">
                  <MapPin className="w-4 h-4" />
                  <span>{draw.location}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {draw.status === "draft" ? (
          <Card className="border-2 border-muted">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Sorteio ainda não realizado
              </CardTitle>
              <CardDescription>
                O organizador ainda não realizou o sorteio. Volte mais tarde para conferir sua atribuição!
              </CardDescription>
            </CardHeader>
          </Card>
        ) : assignment ? (
          <Card className="border-2 border-green/50 bg-green">

            <CardContent>
              <div className="p-6 bg-forest text-green rounded-lg text-center">
                <p className="mb-2">Seu amigo secreto é</p>
                <p className="text-4xl font-bold text-accent">{assignment.receiver.name}</p>
                {assignment.receiver.email && (
                  <p className="text-sm text-forest mt-3">{assignment.receiver.email}</p>
                )}
              </div>
              <p className="text-sm text-forest mt-4 text-center">
                Mantenha segredo! Não conte a ninguém para ter diversão garantida.
              </p>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </DrawToolLayout>
  )
}