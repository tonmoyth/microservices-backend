import { getProduct } from "../clients/productClient.js";
import { getUser } from "../clients/userClient.js";
import { prisma } from "../db.js";


interface CreateOrderInput {
    userId: number;
    productId: number;
    quantity: number;
}

export class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
    }
}

export async function createOrder({ userId, productId, quantity }: CreateOrderInput) {
    if (quantity <= 0) {
        throw new AppError('quantity must be positive', 400);
    }

    // Step 1: verify the user exists
    const user = await getUser(userId);
    if (!user) {
        throw new AppError('user not found', 404);
    }

    // Step 2: verify the product exists and has enough stock
    const product = await getProduct(productId);
    if (!product) {
        throw new AppError('product not found', 404);
    }
    if (product.stock < quantity) {
        throw new AppError('insufficient stock', 409);
    }

    // Step 3: create the order
    const totalPrice = product.price * quantity;
    const order = await prisma.order.create({
        data: { userId, productId, quantity, totalPrice, status: 'confirmed' },
    });

    return order;
}

export async function getOrderByIdService(id: number) {
    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
        throw new AppError('order not found', 404);
    }
    return order;
}

export async function listOrders() {
    return prisma.order.findMany({ orderBy: { id: 'asc' } });
}