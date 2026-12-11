export const instant = false
import { notFound } from "next/navigation"
import { getDrawByCreatorCode, getParticipants, getRestrictions } from "@/lib/amicus/actions/draw-actions"
import { CreatorDashboard } from "@/app/ferramentas/amigo-secreto/_components/creator-dashboard"

export default async function CreatorPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const creatorResult = await getDrawByCreatorCode(code)

  if (creatorResult.error || !creatorResult.data) {
    notFound()
  }

  const participantsResult = await getParticipants(creatorResult.data.id)
  const restrictionsResult = await getRestrictions(creatorResult.data.id)

  return (
    <CreatorDashboard
      draw={creatorResult.data}
      initialParticipants={participantsResult.data || []}
      initialRestrictions={restrictionsResult.data || []}
    />
  )
}