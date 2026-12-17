import type { FastifyReply, FastifyRequest } from "fastify";
import { db } from "../database/index.js";
import { productsSchema } from "../database/schemas/products.js";

interface CreateProductBody {
    image: string;
    title: string;
    description: string;
    stock: number;
    price: number;
}



export const createProduct = async (req: FastifyRequest<{
    Body: CreateProductBody
}>, reply: FastifyReply) => {
    const { image, title, description, price, stock } = req.body;

    const { id } = req.user;

    const [product] = await db.insert(productsSchema).values({
        ownerId: id,
        image,
        title,
        description,
        price: String(price),
        stock
    }).returning();

    return reply.status(200).send(product);
}