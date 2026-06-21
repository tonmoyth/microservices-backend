import { Router } from 'express';
import { signup, login, getUserById } from '../controllers/userController.js';
const userRoutes = Router();
userRoutes.post('/signup', signup);
userRoutes.post('/login', login);
userRoutes.get('/:id', getUserById);
export default userRoutes;
//# sourceMappingURL=userRoutes.js.map