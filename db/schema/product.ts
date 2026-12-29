import { sql } from "drizzle-orm";
import { boolean, date, integer, jsonb, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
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
    }[]>().default([]),
    stock: integer().notNull(),
    is_besst_seller: boolean().notNull(),
    is_new_arrival: boolean().notNull(),
    care: text(),
    price: integer().notNull(),
    // colors: jsonb().$type<{
    //     name: string;
    //     code: string;
    // }[]>().default([]),
    type: productType().notNull(),
    style: styleType().notNull(),
    occasion: occasionType(),
    collection: collectionType().notNull(),
    // material: text().notNull(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})


// Product Review Table 
export const productReviewTable = pgTable('product_review', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    product_id: text().notNull().references(() => productTable.id),
    user_id: text().notNull().references(() => usersTable.id),
    ratings: integer().notNull(),
    comment: text(),
    images: jsonb().$type<{
        url: string;
    }[]>().default([]),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})


// Cart Table 
export const cartTable = pgTable('cart', {
    id: text().primaryKey().notNull().$default(() => uuidv7()),
    user_id: text().notNull().references(() => usersTable.id),
    products: jsonb().$type<{
        id: string;
        quantity: number;
    }[]>().default([]).references(() => productTable.id),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})



// Order Table 
export const orderStatusType = pgEnum('oder_status_type', ['INITIATE', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'])

export const orderTable = pgTable('order', {
    id: text().primaryKey().$default(() => uuidv7()),
    user_id: text().notNull().references(() => usersTable.id),
    products: jsonb().$type<{
        id: string;
        quantity: number;
    }[]>().default([]).references(() => productTable.id),
    total_amount: integer().notNull(),
    delivery_address: text().notNull(), // Need to reference from address table.
    status: orderStatusType().notNull(),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})



// Return Order Table 
export const returnStatusType = pgEnum('return_status_type', ['INITIATE', 'APPROVED', 'REJECTED', 'OUT FOR PICKUP', 'COMPLETED', 'CANCELLED'])
export const replacementStatus = pgEnum('replacement_status', ['INITIATE', 'APPROVED', 'REJECTED', 'OUT FOR DELIVERY', 'DELIVERED', 'CANCELLED'])
export const reasonType = pgEnum('reason_type', ['ITEM IS DAMAGED', 'WRONG ITEM DELIVERED'])

export const returnOrderTable = pgTable('return_order', {
    id: text().primaryKey().$default(() => uuidv7()),
    order_id: text().notNull().references(() => orderTable.id),
    product_id: text().notNull().references(() => productTable.id),
    reason: reasonType().notNull(),
    remarks: text(),
    status: returnStatusType().notNull(),
    is_replacement: boolean().default(false),
    replacement_status: replacementStatus(),
    images: jsonb().$type<{
        url: string;
    }[]>().default([]),
    created_at: timestamp("created_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
    updated_at: timestamp("updated_at", { mode: "date", withTimezone: true }).default(sql`NOW()`).notNull(),
})

