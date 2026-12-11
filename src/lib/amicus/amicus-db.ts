import "server-only"

import { Pool } from "pg"

const globalForPostgres = globalThis as typeof globalThis & {
  postgresPool?: Pool
}

export function getDatabasePool(): Pool {
  if (globalForPostgres.postgresPool) {
    return globalForPostgres.postgresPool
  }

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error("DATABASE_URL is required to connect to PostgreSQL.")
  }

  const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  })

  globalForPostgres.postgresPool = pool
  return pool
}