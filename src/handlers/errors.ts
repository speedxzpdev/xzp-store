import type { FastifyInstance } from "fastify";

export const handlerErrors = (app: FastifyInstance) => {
    app.setErrorHandler((error, request, reply) => {
    request.log.error(error);

    if (!(error instanceof Error)) {
        return reply.status(500).send({
            statusCode: 500,
            error: "Internal Server Error",
            message: "An unexpected error occurred."
        });
    }

    const statusCode =
        "statusCode" in error &&
        typeof error.statusCode === "number" &&
        error.statusCode >= 400 &&
        error.statusCode <= 599
            ? error.statusCode
            : 500;

    if (statusCode >= 500) {
        return reply.status(statusCode).send({
            statusCode,
            error: "Internal Server Error",
            message: "An unexpected error occurred."
        });
    }

    return reply.status(statusCode).send({
        statusCode,
        error: error.name,
        message: error.message
    });
});
}