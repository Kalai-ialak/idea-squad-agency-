import { Pool } from "pg";

export type EnquiryInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
};

type GlobalWithPool = typeof globalThis & {
  __ideaSquadPgPool?: Pool;
  __ideaSquadSchemaReady?: Promise<void>;
};

const globalForPg = globalThis as GlobalWithPool;

function getConnectionString(): string | undefined {
  const url = process.env.DATABASE_URL?.trim();
  return url ? url : undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(getConnectionString());
}

function getPool(): Pool {
  const connectionString = getConnectionString();
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!globalForPg.__ideaSquadPgPool) {
    globalForPg.__ideaSquadPgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }

  return globalForPg.__ideaSquadPgPool;
}

async function ensureSchema(pool: Pool): Promise<void> {
  if (!globalForPg.__ideaSquadSchemaReady) {
    globalForPg.__ideaSquadSchemaReady = pool
      .query(`
        CREATE TABLE IF NOT EXISTS enquiries (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          company TEXT NOT NULL DEFAULT '',
          email TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          service TEXT NOT NULL DEFAULT '',
          budget TEXT NOT NULL DEFAULT '',
          details TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);
      `)
      .then(() => undefined)
      .catch((err) => {
        globalForPg.__ideaSquadSchemaReady = undefined;
        throw err;
      });
  }

  await globalForPg.__ideaSquadSchemaReady;
}

/**
 * Persists a validated contact enquiry into PostgreSQL.
 */
export async function saveEnquiry(input: EnquiryInput): Promise<{ id: number; createdAt: string }> {
  const pool = getPool();
  await ensureSchema(pool);

  const result = await pool.query<{ id: number; created_at: Date }>(
    `INSERT INTO enquiries (name, company, email, phone, service, budget, details)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, created_at`,
    [
      input.name,
      input.company,
      input.email,
      input.phone,
      input.service,
      input.budget,
      input.details,
    ],
  );

  const row = result.rows[0];
  return {
    id: row.id,
    createdAt: row.created_at.toISOString(),
  };
}

/**
 * Verifies PostgreSQL connectivity for health checks.
 */
export async function checkDbHealth(): Promise<"connected" | "not_configured"> {
  if (!isDatabaseConfigured()) {
    return "not_configured";
  }

  const pool = getPool();
  await ensureSchema(pool);
  await pool.query("SELECT 1");
  return "connected";
}
