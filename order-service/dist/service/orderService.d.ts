interface CreateOrderInput {
    userId: number;
    productId: number;
    quantity: number;
}
export declare class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number);
}
export declare function createOrder({ userId, productId, quantity }: CreateOrderInput): Promise<{
    userId: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    status: string;
    createdAt: Date;
    id: number;
}>;
export declare function getOrderByIdService(id: number): Promise<{
    userId: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    status: string;
    createdAt: Date;
    id: number;
}>;
export declare function listOrders(): Promise<{
    userId: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    status: string;
    createdAt: Date;
    id: number;
}[]>;
export {};
