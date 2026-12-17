import type { roleEnum } from "../database/schemas/users.js"

export type Token = {
    id: number,
    email: string,
    role: typeof roleEnum.enumValues[number],
    type: "access" | "refresh"
}