import type { FastifyPluginAsync } from "fastify";
import { userSchema } from "../../../database/schemas/users.js";
import { UserCreateType } from "../../../types/routes/createUser.js";
import { db } from "../../../database/index.js";
import { eq, or } from "drizzle-orm";
import { createUser } from "../../../func/createUser.js";
import { UserLoginType } from "../../../types/routes/login.js";
import { login } from "../../../func/login.js";
import { refreshToken } from "../../../controllers/auth/refreshToken.js";

const auth: FastifyPluginAsync = async (app) => {
    
    app.post<{ Body: typeof userSchema.$inferInsert }>("/login", {
        schema: UserLoginType
    }, async (req, reply) => {

        try {
            const { email, password } = req.body;

            const userLogin = await login(email, password, reply);

            const token = app.jwt.sign({
                id: userLogin.id,
                email: userLogin.email,
                role: userLogin.role,
                type: "access"
            }, {
                expiresIn: "30m"
            });

            const refreshToken = app.jwt.sign({
                id: userLogin.id,
                email: userLogin.email,
                role: userLogin.role,
                type: "refresh"
            }, {
                expiresIn: "7d"
            });

            reply.setCookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "prod",
                sameSite: "strict",
                path: "/",
                maxAge: 30 * 60
            }).setCookie("refresh_token", refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "prod",
                sameSite: "strict",
                path: "/",
                maxAge: 7 * 60 * 24
            }).status(200).send({ message: "Success."});
        } catch(err) {
            reply.status(500).send({error: "Internal error."});
            console.log(err);
        }
    });



    app.post<{ Body: typeof userSchema.$inferInsert }>("/createUser", {
        schema: UserCreateType
    }, async (req, reply) => {
        try {
                const { name, username, password, email } = req.body;

                const [existingUser] = await db.select().from(userSchema).where(
                    or(
                        eq(userSchema.email, email),
                        eq(userSchema.username, username)
                    )
                ).limit(1);

                if(existingUser) {
                    reply.status(409).send({ error: "User Already exists"});
                    return;
                }

                const idUser = await createUser(name, username, password, email);

                if(!idUser?.id || !idUser?.role || !idUser.email) return reply.status(400)

                const token = app.jwt.sign({
                    id: idUser.id,
                    email: idUser.email,
                    role: idUser.role,
                    type: "access"
                }, { expiresIn: "30m"});

                const refreshToken = app.jwt.sign({
                    id: idUser.id,
                    email: idUser.email,
                    role: idUser.role,
                    type: "refresh"
                }, { expiresIn: "7d" });

                reply.setCookie("token",
                    token, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === "prod",
                        sameSite: "strict",
                        path: "/",
                        maxAge: 60 * 30
                    }).setCookie("refresh_token", refreshToken, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === "prod",
                        sameSite: "strict",
                        path: "/",
                        maxAge: 7 * 60 * 24
                    }).status(200).send({ message: "Success."});

        } catch(err) {
            reply.status(500).send({ erro: "Internal error." });
            console.log(err);
        }
    });


    app.post("/refreshToken", refreshToken(app))
}

export default auth;