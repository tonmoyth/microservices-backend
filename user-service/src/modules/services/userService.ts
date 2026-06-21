import bcrypt from 'bcrypt';
import { prisma } from '../../db.js';





interface SignupInput {
    email: string;
    name: string;
    password: string;
}

interface LoginInput {
    email: string;
    password: string;
}

// Custom error class so the controller can tell error types apart
export class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
    }
}

export async function signupUser({ email, name, password }: SignupInput) {
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const user = await prisma.user.create({
            data: { email, name, password: hashedPassword },
        });
        return { id: user.id, email: user.email, name: user.name };
    } catch (err: any) {
        if (err.code === 'P2002') {
            throw new AppError('email already in use', 409);
        }
        throw err;
    }
}

export async function loginUser({ email, password }: LoginInput) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new AppError('invalid credentials', 401);
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
        throw new AppError('invalid credentials', 401);
    }

    return { id: user.id, email: user.email, name: user.name };
}

export async function getUserByIdService(id: number) {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
        throw new AppError('user not found', 404);
    }
    return { id: user.id, email: user.email, name: user.name };
}
