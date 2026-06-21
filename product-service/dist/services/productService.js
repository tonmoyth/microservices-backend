import { prisma } from "../db.js";
export class AppError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}
export async function createProduct({ name, price, stock }) {
    if (price < 0 || stock < 0) {
        throw new AppError('price and stock must be non-negative', 400);
    }
    return prisma.product.create({ data: { name, price, stock } });
}
export async function listProducts() {
    return prisma.product.findMany({ orderBy: { id: 'asc' } });
}
export async function getProductByIdService(id) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
        throw new AppError('product not found', 404);
    }
    return product;
}
//# sourceMappingURL=productService.js.map