"use server"

import { revalidatePath } from "next/cache"
import type { PoolClient } from "pg"
import { generateCode } from "@/lib/amicus/utils/code-generator"
import { findValidAssignments } from "@/lib/amicus/utils/assignment-matcher"
import { getDatabasePool } from "@/lib/amicus/amicus-db"

async function revalidateCreatorRoute(drawId: string) {
  const { rows } = await getDatabasePool().query<{ creator_code: string }>(
    "SELECT creator_code FROM draws WHERE id = $1 LIMIT 1",
    [drawId],
  )
  if (rows[0]) revalidatePath(`/creator/${rows[0].creator_code}`)
}

async function lockDraw(client: PoolClient, drawId: string) {
  const { rows } = await client.query<{ status: string }>(
    "SELECT status FROM draws WHERE id = $1 FOR UPDATE",
    [drawId],
  )
  return rows[0]
}

export async function createDraw(formData: {
  title: string
  description?: string
  budget?: number
  exchangeDate?: string
  location?: string
}) {
  const creatorCode = generateCode()

  try {
    const { rows } = await getDatabasePool().query(
      `INSERT INTO draws (
        creator_code, title, description, budget, exchange_date, location, status
      ) VALUES ($1, $2, $3, $4, $5, $6, 'draft')
      RETURNING *`,
      [
        creatorCode,
        formData.title,
        formData.description || null,
        formData.budget ?? null,
        formData.exchangeDate || null,
        formData.location || null,
      ],
    )

    revalidatePath("/")
    return { data: rows[0], creatorCode }
  } catch (error) {
    console.error("[Amicus] Error creating draw:", error)
    return { error: "Não foi possível criar o sorteio." }
  }
}

export async function getDrawByCreatorCode(creatorCode: string) {
  try {
    const { rows } = await getDatabasePool().query(
      "SELECT * FROM draws WHERE creator_code = $1 LIMIT 1",
      [creatorCode],
    )

    if (!rows[0]) return { error: "Sorteio não encontrado." }
    return { data: rows[0] }
  } catch (error) {
    console.error("[Amicus] Error fetching draw:", error)
    return { error: "Não foi possível carregar o sorteio." }
  }
}

export async function addParticipant(drawId: string, name: string, email?: string) {
  const accessCode = generateCode()
  let client: PoolClient | undefined

  try {
    client = await getDatabasePool().connect()
    await client.query("BEGIN")
    const draw = await lockDraw(client, drawId)
    if (!draw || draw.status !== "draft") {
      await client.query("ROLLBACK")
      return { error: "Não é possível adicionar participantes depois da realização do sorteio." }
    }

    const { rows } = await client.query(
      `INSERT INTO participants (draw_id, name, email, access_code)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [drawId, name, email || null, accessCode],
    )
    await client.query("COMMIT")

    await revalidateCreatorRoute(drawId)
    return { data: rows[0], accessCode }
  } catch (error) {
    if (client) {
      try {
        await client.query("ROLLBACK")
      } catch (rollbackError) {
        console.error("[Amicus] Error rolling back participant transaction:", rollbackError)
      }
    }
    console.error("[Amicus] Error adding participant:", error)
    return { error: "Não foi possível adicionar a pessoa ao sorteio." }
  } finally {
    client?.release()
  }
}

export async function getParticipants(drawId: string) {
  try {
    const { rows } = await getDatabasePool().query(
      "SELECT * FROM participants WHERE draw_id = $1 ORDER BY joined_at ASC",
      [drawId],
    )
    return { data: rows }
  } catch (error) {
    console.error("[Amicus] Error fetching participants:", error)
    return { error: "Não foi possível carregar as pessoas participantes." }
  }
}

export async function addRestriction(drawId: string, participant1Id: string, participant2Id: string) {
  const [smallerId, largerId] = [participant1Id, participant2Id].sort()
  let client: PoolClient | undefined

  try {
    client = await getDatabasePool().connect()
    await client.query("BEGIN")
    const draw = await lockDraw(client, drawId)
    if (!draw) {
      await client.query("ROLLBACK")
      return { error: "Sorteio não encontrado." }
    }
    const { rowCount: participantCount } = await client.query(
      "SELECT id FROM participants WHERE draw_id = $1 AND id = ANY($2::uuid[])",
      [drawId, [smallerId, largerId]],
    )
    if (participantCount !== 2) {
      await client.query("ROLLBACK")
      return { error: "Selecione duas pessoas participantes deste sorteio." }
    }
    const { rows } = await client.query(
      `INSERT INTO restrictions (draw_id, participant1_id, participant2_id)
      VALUES ($1, $2, $3)
      RETURNING *`,
      [drawId, smallerId, largerId],
    )
    await client.query("DELETE FROM assignments WHERE draw_id = $1", [drawId])
    await client.query("UPDATE draws SET status = 'draft' WHERE id = $1", [drawId])
    await client.query("COMMIT")

    await revalidateCreatorRoute(drawId)
    return { data: rows[0] }
  } catch (error) {
    if (client) {
      try {
        await client.query("ROLLBACK")
      } catch (rollbackError) {
        console.error("[Amicus] Error rolling back restriction transaction:", rollbackError)
      }
    }
    console.error("[Amicus] Error adding restriction:", error)
    return { error: "Não foi possível adicionar a restrição." }
  } finally {
    client?.release()
  }
}

export async function removeRestriction(restrictionId: string, drawId: string) {
  let client: PoolClient | undefined

  try {
    client = await getDatabasePool().connect()
    await client.query("BEGIN")
    const draw = await lockDraw(client, drawId)
    if (!draw) {
      await client.query("ROLLBACK")
      return { error: "Sorteio não encontrado." }
    }
    const { rowCount } = await client.query(
      "DELETE FROM restrictions WHERE id = $1 AND draw_id = $2",
      [restrictionId, drawId],
    )
    if ((rowCount ?? 0) > 0) {
      await client.query("DELETE FROM assignments WHERE draw_id = $1", [drawId])
      await client.query("UPDATE draws SET status = 'draft' WHERE id = $1", [drawId])
    }
    await client.query("COMMIT")
    await revalidateCreatorRoute(drawId)
    return { success: true }
  } catch (error) {
    if (client) {
      try {
        await client.query("ROLLBACK")
      } catch (rollbackError) {
        console.error("[Amicus] Error rolling back restriction transaction:", rollbackError)
      }
    }
    console.error("[Amicus] Error removing restriction:", error)
    return { error: "Não foi possível remover a restrição." }
  } finally {
    client?.release()
  }
}

export async function getRestrictions(drawId: string) {
  try {
    const { rows } = await getDatabasePool().query(
      `SELECT
        r.*,
        row_to_json(p1) AS participant1,
        row_to_json(p2) AS participant2
      FROM restrictions r
      JOIN participants p1 ON p1.id = r.participant1_id
      JOIN participants p2 ON p2.id = r.participant2_id
      WHERE r.draw_id = $1`,
      [drawId],
    )
    return { data: rows }
  } catch (error) {
    console.error("[Amicus] Error fetching restrictions:", error)
    return { error: "Não foi possível carregar as restrições." }
  }
}

export async function performDraw(drawId: string) {
  let client: PoolClient | undefined

  try {
    client = await getDatabasePool().connect()
    await client.query("BEGIN")
    const draw = await lockDraw(client, drawId)
    if (!draw) {
      await client.query("ROLLBACK")
      return { error: "Sorteio não encontrado." }
    }

    const { rows: participants } = await client.query<{ id: string }>(
      "SELECT id FROM participants WHERE draw_id = $1",
      [drawId],
    )

    if (participants.length < 2) {
      await client.query("ROLLBACK")
      return { error: "São necessárias pelo menos 2 pessoas para realizar o sorteio." }
    }

    const { rows: restrictions } = await client.query<{
      participant1_id: string
      participant2_id: string
    }>(
      "SELECT participant1_id, participant2_id FROM restrictions WHERE draw_id = $1",
      [drawId],
    )

    const assignments = findValidAssignments(
      participants.map(({ id }) => id),
      restrictions,
    )

    if (!assignments) {
      await client.query("ROLLBACK")
      return {
        error: "Não foi possível encontrar um sorteio válido com as restrições atuais. Tente remover algumas restrições.",
      }
    }

    await client.query("DELETE FROM assignments WHERE draw_id = $1", [drawId])
    await client.query(
      `INSERT INTO assignments (draw_id, giver_id, receiver_id)
      SELECT $1, assignment.giver_id, assignment.receiver_id
      FROM unnest($2::uuid[], $3::uuid[]) AS assignment(giver_id, receiver_id)`,
      [
        drawId,
        assignments.map(({ giverId }) => giverId),
        assignments.map(({ receiverId }) => receiverId),
      ],
    )
    await client.query("UPDATE draws SET status = 'active' WHERE id = $1", [drawId])
    await client.query("COMMIT")

    await revalidateCreatorRoute(drawId)
    return { success: true }
  } catch (error) {
    if (client) {
      try {
        await client.query("ROLLBACK")
      } catch (rollbackError) {
        console.error("[Amicus] Error rolling back draw transaction:", rollbackError)
      }
    }
    console.error("[Amicus] Error performing draw:", error)
    return { error: "Não foi possível realizar o sorteio." }
  } finally {
    client?.release()
  }
}

export async function getParticipantByCode(accessCode: string) {
  try {
    const { rows } = await getDatabasePool().query(
      `SELECT p.*, row_to_json(d) AS draw
      FROM participants p
      JOIN draws d ON d.id = p.draw_id
      WHERE p.access_code = $1
      LIMIT 1`,
      [accessCode],
    )

    if (!rows[0]) return { error: "Participante não encontrado." }
    return { data: rows[0] }
  } catch (error) {
    console.error("[Amicus] Error fetching participant:", error)
    return { error: "Não foi possível carregar os dados do participante." }
  }
}

export async function getAssignment(participantId: string) {
  try {
    const { rows } = await getDatabasePool().query(
      `SELECT a.*, row_to_json(receiver) AS receiver
      FROM assignments a
      JOIN participants receiver ON receiver.id = a.receiver_id
      WHERE a.giver_id = $1
      LIMIT 1`,
      [participantId],
    )

    if (!rows[0]) return { error: "Sorteio ainda não disponível." }
    return { data: rows[0] }
  } catch (error) {
    console.error("[Amicus] Error fetching assignment:", error)
    return { error: "Não foi possível carregar o resultado do sorteio." }
  }
}

export async function getCreatorParticipant(creatorCode: string) {
  try {
    const { rows } = await getDatabasePool().query(
      "SELECT id FROM draws WHERE creator_code = $1 LIMIT 1",
      [creatorCode],
    )

    if (!rows[0]) return { data: null }
    // Creators do not automatically join as participants yet.
    return { data: null }
  } catch (error) {
    console.error("[Amicus] Error fetching creator draw:", error)
    return { error: "Não foi possível carregar os dados do organizador." }
  }
}