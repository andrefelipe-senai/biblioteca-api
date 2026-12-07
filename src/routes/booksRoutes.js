import BooksController from '../controllers/booksController.js';
import {Router} from 'express';

const router = Router();

router.post('/', BooksController.create);
router.get('/', BooksController.list);

export default router;