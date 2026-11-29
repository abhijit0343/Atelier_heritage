import { Router } from 'express';
import { createOrder, getUserOrders, getOrderById } from '../controllers/orderController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

// Protect all order routes with JWT verification
router.use(authenticateToken);

router.post('/', createOrder);
router.get('/', getUserOrders);
router.get('/:id', getOrderById);

export default router;
