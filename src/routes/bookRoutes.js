import BookController from '../controllers/bookController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { Router } from 'express';

const router = Router();

router.get('/', BookController.list);
router.get('/:id', BookController.getById);

router.post('/', authMiddleware, BookController.create);
router.patch('/:id', authMiddleware, BookController.update);

export default router;