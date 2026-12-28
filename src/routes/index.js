import bookRoutes from './bookRoutes.js';
import userRoutes from './userRoutes.js';
import authRoutes from './authRoutes.js';
import { Router } from 'express';

const router = Router();

router.use('/books', bookRoutes);
router.use('/users', userRoutes);
router.use('/auth', authRoutes);

export default router;