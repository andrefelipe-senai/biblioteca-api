import BookController from '../controllers/bookController.js';
import { Router } from 'express';

const router = Router();

router.post('/', BookController.create);
router.patch('/:id', BookController.update);
router.get('/', BookController.list);

export default router;