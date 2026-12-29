import { boolean, check, index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { uuidv7 } from "uuidv7";
import { orderTable, returnOrderTable } from "./product";
import { sql } from "drizzle-orm";

export const paymentTable = pgTable('payment', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    order_id: text().notNull().references(() => orderTable.id),
    transaction_id: text().notNull().unique(),
    amount: integer().notNull(),
    mode: text().notNull(),
    status: text().notNull(),
    currency: text().notNull(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("payment_order_id_idx").on(table.order_id),
    index("payment_status_idx").on(table.status),
    check("payment_amount_positive", sql`${table.amount} > 0`),
])


export const paymentRefundTable = pgTable('payment_refund', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    payment_id: text().notNull().references(() => paymentTable.id),
    return_order_id: text().notNull().references(() => returnOrderTable.id),
    entity: text().notNull(),
    amount: integer().notNull(),
    base_amount: integer().notNull(),
    currency: text().notNull(),
    gateway_payment_id: text().notNull().unique(),
    receipt: text(),
    status: text().notNull(),
    error_occurred: boolean().notNull().default(false),
    error_code: text(),
    error_desc: text(),
    source: text(),
    step: text(),
    speed_requested: text(),
    speed_processed: text(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("payment_refund_payment_id_idx").on(table.payment_id),
    index("payment_refund_return_order_id_idx").on(table.return_order_id),
    index("payment_refund_status_idx").on(table.status),
    check("payment_refund_amount_positive", sql`${table.amount} > 0`),
    check("payment_refund_base_amount_positive", sql`${table.base_amount} > 0`),
])