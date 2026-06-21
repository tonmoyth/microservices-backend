
import type { Request, Response } from 'express';
import { AppError, createOrder, getOrderByIdService, listOrders } from '../service/orderService.js';


export async function create(req: Request, res: Response) {
    try {
        const { userId, productId, quantity } = req.body;

        if (!userId || !productId || !quantity) {
            return res.status(400).json({ error: 'userId, productId, and quantity are required' });
        }

        const order = await createOrder({ userId, productId, quantity });
        res.status(201).json(order);
    } catch (err) {
        handleError(err, res);
    }
}

export async function getOrderById(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);
        const order = await getOrderByIdService(id);
        res.json(order);
    } catch (err) {
        handleError(err, res);
    }
}

export async function list(req: Request, res: Response) {
    try {
        const orders = await listOrders();
        res.json(orders);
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