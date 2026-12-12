import bookRoutes from './bookRoutes.js';
import { Router } from 'express';

const router = Router();

router.use('/books', bookRoutes);

export default router;