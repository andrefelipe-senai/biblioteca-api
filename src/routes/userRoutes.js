import UserController from "../controllers/userController.js";
import { Router } from 'express';

const router = Router();

router.get('/', UserController.list);
router.get('/:id', UserController.getById);
router.post('/', UserController.create);

export default router;