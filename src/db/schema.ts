import { pgTable, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import type { DB } from "@/lib/types";

export const appState = pgTable("app_state", {
  id: text("id").primaryKey(),
  data: jsonb("data").$type<DB>().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});