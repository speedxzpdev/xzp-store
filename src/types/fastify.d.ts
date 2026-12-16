import "fastify";
import "@fastify/jwt";
import { roleEnum } from "../database/schemas/users.js";

type UserRole = (typeof roleEnum.enumValues)[number];

declare module "@fastify/jwt" {
    interface FastifyJWT {
        payload: {
            id: number;
            email: string;
            role: UserRole;
            type: "access" | "refresh";
        };

        user: {
            id: number;
            email: string;
            role: UserRole;
            type: "access" | "refresh";
        };
    }
}