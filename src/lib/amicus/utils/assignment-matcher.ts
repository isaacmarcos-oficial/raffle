import { randomInt } from "node:crypto"

export type DrawRestriction = {
  participant1_id: string
  participant2_id: string
}

export type DrawAssignment = {
  giverId: string
  receiverId: string
}

function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = randomInt(index + 1)
      ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

export function findValidAssignments(
  participantIds: readonly string[],
  restrictions: readonly DrawRestriction[],
): DrawAssignment[] | null {
  if (participantIds.length < 2) return null

  const restrictedPairs = new Set<string>()
  restrictions.forEach(({ participant1_id, participant2_id }) => {
    restrictedPairs.add(`${participant1_id}-${participant2_id}`)
    restrictedPairs.add(`${participant2_id}-${participant1_id}`)
  })

  const optionsByGiver = new Map<string, string[]>()
  participantIds.forEach((giverId) => {
    const receivers = participantIds.filter(
      (receiverId) =>
        receiverId !== giverId && !restrictedPairs.has(`${giverId}-${receiverId}`),
    )
    optionsByGiver.set(giverId, shuffled(receivers))
  })

  const receiverToGiver = new Map<string, string>()
  const tryMatch = (giverId: string, visitedReceivers: Set<string>): boolean => {
    for (const receiverId of optionsByGiver.get(giverId) ?? []) {
      if (visitedReceivers.has(receiverId)) continue
      visitedReceivers.add(receiverId)

      const previousGiver = receiverToGiver.get(receiverId)
      if (!previousGiver || tryMatch(previousGiver, visitedReceivers)) {
        receiverToGiver.set(receiverId, giverId)
        return true
      }
    }
    return false
  }

  const orderedGivers = shuffled([...participantIds]).sort(
    (left, right) =>
      (optionsByGiver.get(left)?.length ?? 0) - (optionsByGiver.get(right)?.length ?? 0),
  )

  for (const giverId of orderedGivers) {
    if (!tryMatch(giverId, new Set<string>())) return null
  }

  const assignments: DrawAssignment[] = []
  receiverToGiver.forEach((giverId, receiverId) => {
    assignments.push({ giverId, receiverId })
  })
  return assignments
}