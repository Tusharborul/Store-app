import { Router } from 'express';
import * as storeController from '../controllers/storeController.js';
import { authenticate } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';

const router = Router();

router.use(authenticate);

router.get(
  '/owner/dashboard',
  authorize('store_owner'),
  storeController.ownerDashboard
);

router.get('/', authorize('admin', 'user'), storeController.listStores);
router.get('/:id', authorize('admin', 'user'), storeController.getStore);

export default router;
