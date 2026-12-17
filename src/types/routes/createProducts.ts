import type { FastifySchema } from "fastify";

export const createProductType: FastifySchema = {
    body: {
        type: "object",
        required: ["image", "title", "description", "price", "stock"],
        additionalProperties: false,
        properties: {
            image: {
                type: "string"
            },
            title: {
                type: "string",
                minLength: 1,
                maxLength: 200
            },
            description: {
                type: "string"
            },

            price: {
                type: "number",
                minimum: 0.1,
                maximum: 10 * 1000 * 1000
            },
            stock: {
                type: "integer",
                minimum: 1
            }
        }
    }
}