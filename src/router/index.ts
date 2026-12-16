import type { FastifyPluginAsync } from "fastify";
import v1_routes from "./v1/index.js";


const routes: FastifyPluginAsync = async (app) => {

    app.register(v1_routes, {
        prefix: "/v1"
    });
}

export default routes;