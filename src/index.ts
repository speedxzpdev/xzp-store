import "dotenv/config"
import fastify from "fastify"
import routes from "./router/index.js";
import fastifyJwt from "@fastify/jwt";
import fastifyCookie from "@fastify/cookie";
import fastifyRateLimit from "@fastify/rate-limit";
import swaggerPlugin from "./plugins/swagger.js";
import { handlerErrors } from "./handlers/errors.js";

async function bootstrap() {
    const app = fastify();

    handlerErrors(app);

    app.register(swaggerPlugin);

    app.register(fastifyRateLimit, {
        global: false
    })

    app.register(fastifyJwt, {
        secret: process.env.SECRET_JWT!,

        cookie: {
            cookieName: "token",
            signed: false
        }
    });

    app.register(fastifyCookie);

    app.register(routes, {
        prefix: "/api"
    })

    app.get("/", (request, reply) => {
        return reply.send("Ok!")
    });


    try {
        app.listen({port: Number(process.env.PORT!) || 3000}, (err, adress) => {
            console.log(`Rodando servidor em ${adress}`);

            if(err) {
                console.log(err);
                process.exit(1);
            }
        })
    } catch(err) {
        console.log(err);
    }
}

bootstrap();