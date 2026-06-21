interface SignupInput {
    email: string;
    name: string;
    password: string;
}
interface LoginInput {
    email: string;
    password: string;
}
export declare class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number);
}
export declare function signupUser({ email, name, password }: SignupInput): Promise<{
    id: number;
    email: string;
    name: string;
}>;
export declare function loginUser({ email, password }: LoginInput): Promise<{
    id: number;
    email: string;
    name: string;
}>;
export declare function getUserByIdService(id: number): Promise<{
    id: number;
    email: string;
    name: string;
}>;
export {};
