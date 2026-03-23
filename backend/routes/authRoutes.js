import express from 'express';
import { register, login, getProfile, seedAdmin } from '../controllers/authController.js';
import { auth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/signup', register);
router.post('/login', login);
router.get('/profile', auth, getProfile);

export default router;
