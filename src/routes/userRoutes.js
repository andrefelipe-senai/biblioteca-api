import UserController from "../controllers/userController.js";
import { Router } from 'express';

const router = Router();

router.post('/', UserController.create);

export default router;