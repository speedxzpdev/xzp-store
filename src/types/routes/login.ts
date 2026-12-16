import type { FastifySchema } from "fastify";

export const UserLoginType: FastifySchema = {
    body: {
        type: "object",
        required: ["password", "email"],
        additionalProperties: true,
        properties: {
            email: {
                type: "string",
                format: "email"
            },
            password: {
                type: "string",
                minLength: 8
            }
        }
    }
} as const