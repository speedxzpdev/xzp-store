
import fp from "fastify-plugin";
import type { FastifyInstance } from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";

async function swaggerPlugin(app: FastifyInstance) {
    await app.register(swagger, {
        openapi: {
            info: {
                title: "mercado-xzp",
                description: "Documentação do mercadu xiszepe",
                version: "1.0.0"
            },
            servers: [
                {
                    url: "http://localhost:3000"
                }
            ]
        }
    });

    await app.register(swaggerUI, {
        routePrefix: "/docs"
    });
}

export default fp(swaggerPlugin);
