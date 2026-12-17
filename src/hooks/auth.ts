import type { FastifyReply, FastifyRequest } from "fastify";

export async function authHook(req: FastifyRequest, reply: FastifyReply) {
    const { token } = req.cookies;

    if(!token) {
        return reply.status(401).send({
        error: "Missing authentication token."
    });
    }

    try {
        await req.jwtVerify({
            onlyCookie: true
        });

        if(req.user.type !== "access") {
            return reply.status(401).send("Is not access token.");
        }
    } catch {
        return reply.status(401).send({ error: "invalid or expired token." });
    }
}