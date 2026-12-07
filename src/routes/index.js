import booksRoutes from './booksRoutes.js';
import { Router } from 'express';

const router = Router();

router.use('/books', booksRoutes);

export default router;