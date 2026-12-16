/*
ESTE ARQUIVO REGISTRA TODAS AS ROTAS DA API E ALGUNS RATE LIMITS

COPYRIGHTS @Speedxzpdev
*/

import type { FastifyPluginAsync } from "fastify";
import auth from "./auth/auth.routes.js";
import rateLimit from "@fastify/rate-limit";
import { userRoutes } from "./users/user.routes.js";

const v1_routes: FastifyPluginAsync = async (app) => {

    // Rota destinada a funcoes do usuario
    app.register(async (instance) => {

        await instance.register(rateLimit, {
            global: true,
            max: 20,
            timeWindow: "1 minute"
        });

        await instance.register(userRoutes);
    },

    { prefix: "/user" }
);

    // Rota destinada a autentificacao
    app.register(async (instance) => {
    await instance.register(rateLimit, {
        global: true,
        max: 5,
        timeWindow: "5 minute"
    });

    await instance.register(auth);
}, {
    prefix: "/auth"
});
}

export default v1_routes;