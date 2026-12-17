import type { FastifySchema } from "fastify";

export const addCartType: FastifySchema = {
    body: {
        type: "object",
        required: ["id", "amount"],
        additionalProperties: false,
        properties: {
            id: {
                type: "integer"
            },
            amount: {
                type: "integer",
                minimum: 1
            }
        }
    }
}