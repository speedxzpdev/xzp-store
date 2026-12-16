import { integer, numeric, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { userSchema } from "./users.js";

export const productsSchema = pgTable("products", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    ownerId: integer().references(() => userSchema.id),
    image: text().notNull(),
    title: varchar({ length: 200 }).notNull(),
    description: text().default(""),
    price: numeric({ precision: 10, scale: 2 }).notNull(),
    sales: integer().default(0)
});