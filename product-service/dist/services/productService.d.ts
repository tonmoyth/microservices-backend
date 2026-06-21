interface CreateProductInput {
    name: string;
    price: number;
    stock: number;
}
export declare class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number);
}
export declare function createProduct({ name, price, stock }: CreateProductInput): Promise<{
    name: string;
    price: number;
    stock: number;
    createdAt: Date;
    id: number;
}>;
export declare function listProducts(): Promise<{
    name: string;
    price: number;
    stock: number;
    createdAt: Date;
    id: number;
}[]>;
export declare function getProductByIdService(id: number): Promise<{
    name: string;
    price: number;
    stock: number;
    createdAt: Date;
    id: number;
}>;
export {};
