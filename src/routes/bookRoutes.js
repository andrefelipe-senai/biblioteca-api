import BookController from '../controllers/bookController.js';
import {Router} from 'express';

const router = Router();

router.post('/', BookController.create);
router.get('/', BookController.list);

export default router;