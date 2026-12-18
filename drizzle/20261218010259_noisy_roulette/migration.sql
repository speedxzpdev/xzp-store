CREATE TYPE "order_state" AS ENUM('pending', 'paid', 'processing', 'shipped', 'in_transit', 'out_for_delivery', 'delivered', 'cancelled', 'returned');--> statement-breakpoint
CREATE TABLE "order_history" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "order_history_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"orderId" integer NOT NULL,
	"state" "order_state" NOT NULL,
	"description" text,
	"createAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "orders_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"ticket" text,
	"trakingCode" text NOT NULL,
	"purchaseId" integer NOT NULL,
	"vendorId" integer NOT NULL,
	"deadline" timestamp,
	"state" "order_state" DEFAULT 'pending'::"order_state" NOT NULL,
	"distName" text NOT NULL,
	"createAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "order_history" ADD CONSTRAINT "order_history_orderId_orders_id_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_purchaseId_users_id_fkey" FOREIGN KEY ("purchaseId") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_vendorId_users_id_fkey" FOREIGN KEY ("vendorId") REFERENCES "users"("id");