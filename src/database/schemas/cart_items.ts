import { integer, pgTable, serial, timestamp } from "drizzle-orm/pg-core";
import { userSchema } from "./users.js";
import { productsSchema } from "./products.js";

export const cartItemsSchema = pgTable("cart_items", {
    id: serial().primaryKey(),
    userId: integer().references(() => userSchema.id).notNull(),
    idProduct: integer().references(() => productsSchema.id).notNull(),
    amount: integer().default(1).notNull(),
    createAt: timestamp().defaultNow().notNull()
});