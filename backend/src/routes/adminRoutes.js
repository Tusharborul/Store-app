import { Router } from 'express';
import * as adminController from '../controllers/adminController.js';
import { authenticate } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';
import { validate } from '../middlewares/validate.js';
import {
  adminCreateUserValidator,
  createStoreValidator,
} from '../validators/authValidators.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/stats', adminController.getStats);
router.post('/users', adminCreateUserValidator, validate, adminController.createUser);
router.get('/users', adminController.listUsers);
router.get('/users/:id', adminController.getUser);
router.get('/store-owners', adminController.listStoreOwners);
router.post('/stores', createStoreValidator, validate, adminController.createStore);
router.get('/stores', adminController.listStores);

export default router;
