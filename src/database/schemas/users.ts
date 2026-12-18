import { integer, numeric, pgEnum, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["user", "vendedor", "mod", "admin"])

export const userSchema = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    username: varchar({ length: 30 }).notNull().unique(),
    password: text().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    money: numeric({ precision: 15, scale: 2 }).default("0").notNull(),
    createAt: timestamp().defaultNow().notNull(),
    role: roleEnum().default("user").notNull()
});