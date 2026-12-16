import type { FastifyInstance } from "fastify";
import { authHook } from "../../../hooks/auth.js";

export const userRoutes = async (app: FastifyInstance) => {
    app.addHook("preHandler", authHook);

    app.get("", async (req, reply) => {
        const { id } = req.user;
    })
}