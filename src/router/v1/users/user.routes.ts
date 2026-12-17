import type { FastifyInstance } from "fastify";
import { authHook } from "../../../hooks/auth.js";
import { db } from "../../../database/index.js";
import { userSchema } from "../../../database/schemas/users.js";
import { eq } from "drizzle-orm";
import { createProduct } from "../../../controllers/createProduct.js";
import { createProductType } from "../../../types/routes/createProducts.js";
import { addCart } from "../../../controllers/addCart.js";
import { addCartType } from "../../../types/routes/addCart.js";

export const userRoutes = async (app: FastifyInstance) => {
    app.addHook("preHandler", authHook);

    app.post("/createProduct", { schema: createProductType }, createProduct);

    app.post("/addCart", { schema: addCartType }, addCart);

    app.get("/info", async (req, reply) => {
        const { id, email, role } = req.user;

        const [user] = await db.select({
            name: userSchema.name,
            username: userSchema.username,
        }).from(userSchema).where(
            eq(userSchema.id, id)
        );

        if(!user) {
            return reply.status(404);
        }

        const userNormalize = {
            ...user,
            email,
            role,
            id
        }

        return reply.status(200).send(userNormalize);
    });
}