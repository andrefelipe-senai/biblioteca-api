import bookRoutes from './bookRoutes.js';
import userRoutes from './userRoutes.js';
import { Router } from 'express';

const router = Router();

router.use('/books', bookRoutes);
router.use('/users', userRoutes);

export default router;