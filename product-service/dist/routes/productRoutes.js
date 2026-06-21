import { Router } from 'express';
import { create, getProductById, list } from '../controllers/productController.js';
const productRoutes = Router();
productRoutes.post('/', create);
productRoutes.get('/', list);
productRoutes.get('/:id', getProductById);
export default productRoutes;
//# sourceMappingURL=productRoutes.js.map