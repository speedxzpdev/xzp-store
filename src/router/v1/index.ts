import type { FastifyPluginAsync } from "fastify";
import auth from "./auth/auth.routes.js";
import rateLimit from "@fastify/rate-limit";

const v1_routes: FastifyPluginAsync = async (app) => {
    app.register(async (instance) => {
    await instance.register(rateLimit, {
        global: true,
        max: 5,
        timeWindow: "1 minute"
    });

    await instance.register(auth);
}, {
    prefix: "/auth"
});
}

export default v1_routes;