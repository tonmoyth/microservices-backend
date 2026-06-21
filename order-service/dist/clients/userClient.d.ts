export interface User {
    id: number;
    email: string;
    name: string;
}
export declare function getUser(userId: number): Promise<User | null>;
