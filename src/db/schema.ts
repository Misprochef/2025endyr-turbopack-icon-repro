import { pgTable, serial, timestamp } from "drizzle-orm/pg-core";

export const iconReproEvents = pgTable("icon_repro_events", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
