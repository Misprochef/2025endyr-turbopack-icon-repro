import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "../db/schema";

const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@db:5432/repro";

const client = postgres(databaseUrl, {
  prepare: false,
  max: 1,
  idle_timeout: 5,
  connect_timeout: 2,
});

export const db = drizzle(client, { schema });
