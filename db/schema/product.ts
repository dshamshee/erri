import { sql } from "drizzle-orm";
import { boolean, check, index, integer, jsonb, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { uuidv7 } from "uuidv7";
import { usersTable } from "./user";


export const productType = pgEnum('product_type', ['EAR CUFF', 'EARRINGS', 'NECKLACE', 'BRACELET'])
export const styleType = pgEnum('style_type', ['INDIAN WEAR', 'WESTERN WEAR'])
export const occasionType = pgEnum('occasion_type', ['BRIDAL', 'FESTIVE', 'WEDDING GUEST', 'PARTY WEAR', 'COCKTAIL', 'COLLEGE FEST', 'ENGAGEMENT', 'HALDI', 'MEHANDI', 'OFFICE WEAR', 'WEDDING'])
export const collectionType = pgEnum('collection_type', ['JODHPURI JHUMKE', 'OLD MONEY DAYS', 'RANGOLI', 'RANGREZ', 'OXIDISED ROZANA', 'SANDSTONE VIBES', 'HEAVY METAL', 'INDIAN FOLK ART', 'JHUMKA BAREILY WALA'])


// Product Table 
export const productTable = pgTable('product', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    name: text().notNull(),
    description: text().notNull(),
    images: jsonb().$type<{
        url: string;
    }[]>().notNull().default([]),
    stock: integer().notNull(),
    is_active: boolean().notNull().default(true),
    is_best_seller: boolean().notNull(),
    is_new_arrival: boolean().notNull(),
    care: text(),
    price: integer().notNull(),
    type: productType().notNull(),
    style: styleType().notNull(),
    occasion: occasionType(),
    collection: collectionType().notNull(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("product_type_idx").on(table.type),
    index("product_style_idx").on(table.style),
    index("product_collection_idx").on(table.collection),
    index("product_is_active_idx").on(table.is_active),
    check("product_stock_non_negative", sql`${table.stock} >= 0`),
    check("product_price_non_negative", sql`${table.price} >= 0`),
])


// Product Review Table 
export const productReviewTable = pgTable('product_review', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    product_id: text().notNull().references(() => productTable.id, { onDelete: "cascade" }),
    user_id: text().notNull().references(() => usersTable.id, { onDelete: "cascade" }),
    ratings: integer().notNull(),
    comment: text(),
    images: jsonb().$type<{
        url: string;
    }[]>().notNull().default([]),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("product_review_product_id_idx").on(table.product_id),
    index("product_review_user_id_idx").on(table.user_id),
    check('ratings_check', sql`${table.ratings} >= 1 AND ${table.ratings} <= 5`),
])


// Cart Table 
export const cartTable = pgTable('cart', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    user_id: text().notNull().unique().references(() => usersTable.id, { onDelete: "cascade" }),
    products: jsonb().$type<{
        id: string;
        quantity: number;
    }[]>().notNull().default([]),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("cart_products_gin_idx").using("gin", table.products),
])



// Order Table 
export const orderStatusType = pgEnum('order_status_type', ['INITIATE', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'])

export const orderTable = pgTable('order', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    user_id: text().notNull().references(() => usersTable.id),
    delivery_address_snapshot: jsonb().$type<{
        name: string;
        locality: string;
        city: string;
        state: string;
        pin_code: string;
        phone: string;
    }>().notNull(),
    products: jsonb().$type<{
        id: string;
        quantity: number;
        unit_price: number;
    }[]>().notNull(),
    total_amount: integer().notNull(),
    status: orderStatusType().notNull(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("order_user_id_idx").on(table.user_id),
    index("order_status_idx").on(table.status),
    index("order_products_gin_idx").using("gin", table.products),
    check("order_total_amount_non_negative", sql`${table.total_amount} >= 0`),
])



// Return Order Table 
export const returnStatusType = pgEnum('return_status_type', ['INITIATE', 'APPROVED', 'REJECTED', 'OUT FOR PICKUP', 'COMPLETED', 'CANCELLED'])
export const replacementStatus = pgEnum('replacement_status', ['INITIATE', 'APPROVED', 'REJECTED', 'OUT FOR DELIVERY', 'DELIVERED', 'CANCELLED'])
export const reasonType = pgEnum('reason_type', ['ITEM IS DAMAGED', 'WRONG ITEM DELIVERED'])

export const returnOrderTable = pgTable('return_order', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    order_id: text().notNull().references(() => orderTable.id),
    product_id: text().notNull().references(() => productTable.id),
    quantity: integer().notNull(),
    reason: reasonType().notNull(),
    remarks: text(),
    status: returnStatusType().notNull(),
    is_replacement: boolean().notNull().default(false),
    replacement_status: replacementStatus(),
    images: jsonb().$type<{
        url: string;
    }[]>().notNull().default([]),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull().$onUpdate(() => new Date()),
}, (table) => [
    index("return_order_order_id_idx").on(table.order_id),
    index("return_order_product_id_idx").on(table.product_id),
    index("return_order_status_idx").on(table.status),
    check("return_order_quantity_positive", sql`${table.quantity} > 0`),
])

