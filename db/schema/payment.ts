import { boolean, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { uuidv7 } from "uuidv7";
import { orderTable } from "./product";
import { sql } from "drizzle-orm";

export const paymentTable = pgTable('payment', {
    id: text().primaryKey().$default(()=> uuidv7()),
    order_id: text().notNull().references(()=> orderTable.id),
    transaction_id: text().notNull().unique(),
    amount: integer().notNull(),
    mode: text().notNull(),
    status: text().notNull(),
    currency: text().notNull(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})


export const paymentRefundTable = pgTable('payment_refund', {
    id: text().primaryKey().$default(()=> uuidv7()),
    payment_id: text().notNull().references(()=> paymentTable.id),
    entity: text().notNull(),
    amount: integer().notNull(),
    base_amount: integer().notNull(),
    currency: text().notNull(),
    gateway_payment_id: text().notNull().unique(),
    receipt: text(),
    status: text().notNull(),
    error_occured: boolean().default(false),
    error_code: text(),
    error_decp: text(),
    source: text(),
    step: text(),
    speed_requested: text(),
    speed_processed: text(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})