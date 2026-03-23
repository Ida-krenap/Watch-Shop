import express from 'express';
import { 
  createOrder, 
  getMyOrders, 
  getAllOrders, 
  updateOrderStatus,
  getOrderById
} from '../controllers/orderController.js';
import { auth, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', auth, createOrder);
router.get('/myorders', auth, getMyOrders);
router.get('/:id', auth, getOrderById);

router.get('/', auth, admin, getAllOrders);
router.put('/:id/status', auth, admin, updateOrderStatus);

export default router;
