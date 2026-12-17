import type { FastifyReply, FastifyRequest } from "fastify";
import { db } from "../database/index.js";
import { productsSchema } from "../database/schemas/products.js";
import { eq } from "drizzle-orm";
import { cartItemsSchema } from "../database/schemas/cart_items.js";

interface AddCart {
    id: number,
    amount: number
}

export const addCart = async (req: FastifyRequest<{ Body: AddCart }>, reply: FastifyReply) => {
    const body = req.body;

    const { id } = req.user;

    const [product] = await db.select({
        ownerId: productsSchema.ownerId,
        stock: productsSchema.stock
    }).from(productsSchema).where(
        eq(productsSchema.id, body.id)
    ).limit(1);

    if(!product) {
        return reply.status(404).send({ error: "Product not found."});
    }

    if(product.stock < 1) {
        return reply.status(404).send({ error: "Not in stock" })
    }

    if(product.stock < body.amount) {
        return reply.status(403).send({ error: "Insuficient stock."})
    }

    if(id === product?.ownerId) {
        return reply.status(403).send({ error: "You cannot add your own product to the cart." });
    }

    await db.insert(cartItemsSchema).values({
        userId: id,
        idProduct: body.id,
        amount: body.amount
    });

    return reply.status(200).send({ message: "Item added to cart."});
}