
import type { Request, Response } from 'express';
import { AppError, createProduct, getProductByIdService, listProducts } from '../services/productService.js';


export async function create(req: Request, res: Response) {
    try {
        const { name, price, stock } = req.body;

        if (!name || price === undefined || stock === undefined) {
            return res.status(400).json({ error: 'name, price, and stock are required' });
        }

        const product = await createProduct({ name, price, stock });
        res.status(201).json(product);
    } catch (err) {
        handleError(err, res);
    }
}

export async function list(req: Request, res: Response) {
    try {
        const products = await listProducts();
        res.json(products);
    } catch (err) {
        handleError(err, res);
    }
}

export async function getProductById(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);
        const product = await getProductByIdService(id);
        res.json(product);
    } catch (err) {
        handleError(err, res);
    }
}

function handleError(err: unknown, res: Response) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'something went wrong' });
}