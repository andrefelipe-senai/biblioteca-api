import BookController from '../controllers/bookController.js';
import { Router } from 'express';

const router = Router();

router.get('/', BookController.list);
router.get('/:id', BookController.getById);
router.post('/', BookController.create);
router.patch('/:id', BookController.update);

export default router;