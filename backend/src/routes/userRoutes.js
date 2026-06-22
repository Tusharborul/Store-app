import { Router } from 'express';
import * as userController from '../controllers/userController.js';
import { authenticate } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';

const router = Router();

router.use(authenticate);

router.get('/profile', userController.getProfile);
router.get('/:id', authorize('admin'), userController.getUser);

export default router;
