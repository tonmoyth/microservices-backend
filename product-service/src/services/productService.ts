import { prisma } from "../db.js";


interface CreateProductInput {
    name: string;
    price: number;
    stock: number;
}

export class AppError extends Error {
    statusCode: number;
    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
    }
}

export async function createProduct({ name, price, stock }: CreateProductInput) {
    if (price < 0 || stock < 0) {
        throw new AppError('price and stock must be non-negative', 400);
    }
    return prisma.product.create({ data: { name, price, stock } });
}

export async function listProducts() {
    return prisma.product.findMany({ orderBy: { id: 'asc' } });
}

export async function getProductByIdService(id: number) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
        throw new AppError('product not found', 404);
    }
    return product;
}