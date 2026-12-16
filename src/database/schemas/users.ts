import { integer, pgEnum, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["user", "vendedor", "mod", "admin"])

export const userSchema = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({ length: 255 }).notNull(),
    username: varchar({ length: 30 }).notNull().unique(),
    password: text().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    createAt: timestamp().defaultNow().notNull(),
    role: roleEnum().default("user").notNull()
});