CREATE TYPE "role" AS ENUM('user', 'vendedor', 'mod', 'admin');--> statement-breakpoint
CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(255) NOT NULL,
	"username" varchar(30) NOT NULL UNIQUE,
	"password" text NOT NULL,
	"email" varchar(255) NOT NULL UNIQUE,
	"createAt" timestamp DEFAULT now() NOT NULL,
	"role" "role" DEFAULT 'user'::"role" NOT NULL
);
