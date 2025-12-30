import { sql } from "drizzle-orm";
import { db } from "./db";
import { iconReproEvents } from "../db/schema";

export const getIconReproCount = async () => {
  try {
    const rows = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(iconReproEvents);
    return rows[0]?.count ?? 0;
  } catch {
    return null;
  }
};
