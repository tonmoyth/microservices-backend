import { Router } from 'express';
import { create, getOrderById, list } from '../controllers/orderController.js';
const router = Router();
router.post('/', create);
router.get('/', list);
router.get('/:id', getOrderById);
export const orderRoutes = router;
//# sourceMappingURL=orderRoutes.js.map