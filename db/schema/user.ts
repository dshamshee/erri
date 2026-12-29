import { sql } from "drizzle-orm";
import { boolean, index, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { uuidv7 } from "uuidv7";

export const usersTable = pgTable("users", {
  id: text().primaryKey().notNull().$default(() => uuidv7()),
  name: text().notNull(),
  email: text().notNull().unique(),
  phone: text().notNull().unique(),
  password: text().notNull(),
  created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
  updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
});


export const addressTable = pgTable('address', {
  id: text().primaryKey().notNull().$default(() => uuidv7()),
  user_id: text().notNull().references(() => usersTable.id, { onDelete: "cascade" }),
  name: text().notNull(),
  locality: text().notNull(),
  city: text().notNull(),
  state: text().notNull(),
  pin_code: text().notNull(),
  phone: text().notNull(),
  is_default: boolean().notNull().default(false),
  created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
  updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
  index("address_user_id_idx").on(table.user_id),
  uniqueIndex("address_one_default_per_user_idx").on(table.user_id).where(sql`${table.is_default} = true`),
])