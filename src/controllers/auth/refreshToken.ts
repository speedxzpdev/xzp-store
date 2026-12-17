import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { Token } from "../../types/token.js";

export const refreshToken = (app: FastifyInstance) => {
    return async (req: FastifyRequest, reply: FastifyReply) => {
            const { refresh_token } = req.cookies;

            if(!refresh_token) {
                return reply.status(403).send({ error: "refresh_token not provided."});
            }

            try {
                const { id, role, type, email } = app.jwt.verify<Token>(refresh_token);

                if(type !== "refresh") {
                    return reply.status(403).send({ error: "Token is not refresh type."});
                }

                const token = app.jwt.sign({
                    id, role, type: "access", email
                }, { expiresIn: "30m"});

                return reply.setCookie("token", token, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "prod",
                    sameSite: "strict",
                    path: "/",
                    maxAge: 60 * 30
                }).status(200).send({ message: "Token refreshed successfully."});

            } catch {
                return reply.status(401).send({ error: "Invalid or expired refresh token." });
            }

    }

}