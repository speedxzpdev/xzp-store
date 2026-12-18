import { integer, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { userSchema } from "./users.js";

export const stateOrder = pgEnum("order_state", [
    "pending",
    "paid",
    "processing",
    "shipped",
    "in_transit",
    "out_for_delivery",
    "delivered",
    "cancelled",
    "returned"
]);


export const ordersSchema = pgTable("orders", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    ticket: text(),
    trakingCode: text().notNull(),
    purchaseId: integer().references(() => userSchema.id).notNull(),
    vendorId: integer().references(() => userSchema.id).notNull(),
    deadline: timestamp(),
    state: stateOrder().default("pending").notNull(),
    distName: text().notNull(),
    createAt: timestamp().defaultNow().notNull(),
});

export const orderHistorySchema = pgTable("order_history", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),

    orderId: integer()
        .references(() => ordersSchema.id)
        .notNull(),

    state: stateOrder().notNull(),

    description: text(),

    createAt: timestamp().defaultNow().notNull()
});