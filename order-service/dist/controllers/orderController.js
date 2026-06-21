import { AppError, createOrder, getOrderByIdService, listOrders } from '../service/orderService.js';
export async function create(req, res) {
    try {
        const { userId, productId, quantity } = req.body;
        if (!userId || !productId || !quantity) {
            return res.status(400).json({ error: 'userId, productId, and quantity are required' });
        }
        const order = await createOrder({ userId, productId, quantity });
        res.status(201).json(order);
    }
    catch (err) {
        handleError(err, res);
    }
}
export async function getOrderById(req, res) {
    try {
        const id = Number(req.params.id);
        const order = await getOrderByIdService(id);
        res.json(order);
    }
    catch (err) {
        handleError(err, res);
    }
}
export async function list(req, res) {
    try {
        const orders = await listOrders();
        res.json(orders);
    }
    catch (err) {
        handleError(err, res);
    }
}
function handleError(err, res) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'something went wrong' });
}
//# sourceMappingURL=orderController.js.map