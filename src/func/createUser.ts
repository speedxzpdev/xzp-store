import { hash } from 'argon2';
import { userSchema } from '../database/schemas/users.js';
import { db } from '../database/index.js';

export const createUser = async (name: string, 
    username: string, 
    password: string, email: string) => {

        const usernameNormalize = username.replaceAll(" ", "_").replaceAll("\n", "");

        const passwordHash = await hash(password);

        const user: typeof userSchema.$inferInsert = {
            name: name,
            username: username,
            email,
            password: passwordHash
        }

        const userId= await db.insert(userSchema).values(user).returning({
            id: userSchema.id,
            role: userSchema.role,
            email: userSchema.email
        });

        return userId[0];
}