import type { FastifyReply, FastifyRequest } from "fastify";

export async function authMiddleware(req: FastifyRequest, reply: FastifyReply) {
    const { token } = req.cookies;

    if(!token) {
        return reply.status(401);
    }

    try {
        await req.jwtVerify({
            onlyCookie: true
        });
    } catch {
        reply.status(401).send({ error: "invalid or expired token." });
    }
}