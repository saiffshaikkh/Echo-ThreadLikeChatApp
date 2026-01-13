import pg, { QueryResult, QueryResultRow } from "pg";
import dotenv from "dotenv";
import { logger } from "../lib/logger.js";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  const result = await pool.query<T>(text, params as any[]);
  return result;
}

export async function assertDatabaseConnection() {
  try {
    await query("SELECT 1;");
    logger.info("Connected to NeonDB");
  } catch (err) {
    throw err;
  }
}
