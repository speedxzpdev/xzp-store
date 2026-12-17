import type { FastifySchema } from "fastify";

export const UserCreateType: FastifySchema = {
    body: {
        type: "object",
        required: ["name", "username", "password", "email"],
        additionalProperties: false,
        properties: {
            name: {
                type: "string",
                minLength: 2,
                maxLength: 100
            },
            email: {
                type: "string",
                format: "email"
            },
            username: {
                type: "string",
                minLength: 3,
                maxLength: 50
            },
            password: {
                type: "string",
                minLength: 8
            }
        }
    }
} as const