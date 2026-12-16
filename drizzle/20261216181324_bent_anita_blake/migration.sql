CREATE TABLE "cart_items" (
	"id" serial PRIMARY KEY,
	"userId" integer NOT NULL,
	"idProduct" integer NOT NULL,
	"amount" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "createAt" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "ownerId" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "sales" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_userId_users_id_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_idProduct_products_id_fkey" FOREIGN KEY ("idProduct") REFERENCES "products"("id");