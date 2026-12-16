import { eq, or } from "drizzle-orm";
import { db } from "../database/index.js";
import { userSchema } from "../database/schemas/users.js";
import { verify } from "argon2";
import type { FastifyInstance, FastifyReply, RouteOptions } from "fastify";

export const login = async (email: string, password: string, reply: FastifyReply) => {

    const genericMessage = "Email or Password incorret."

    const user = await db.select({
        id: userSchema.id,
        password: userSchema.password,
        role: userSchema.role,
        email: userSchema.email
    }).from(userSchema).where(
            eq(userSchema.email, email)
    ).limit(1);

    if(!user[0]) {
        return reply.status(403).send({error: genericMessage});
    }

    const isCorret = await verify(user[0].password, password);

    if(!isCorret) {
        return reply.status(403).send({error: genericMessage});
    }

    return user[0]
}