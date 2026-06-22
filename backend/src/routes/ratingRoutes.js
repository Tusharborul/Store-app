import { Router } from 'express';
import * as ratingController from '../controllers/ratingController.js';
import { authenticate } from '../middlewares/auth.js';
import { authorize } from '../middlewares/role.js';
import { validate } from '../middlewares/validate.js';
import { ratingValidator } from '../validators/authValidators.js';

const router = Router();

router.use(authenticate, authorize('user'));

router.post(
  '/:storeId',
  ratingValidator,
  validate,
  ratingController.upsertRating
);
router.get('/:storeId', ratingController.getMyRating);

export default router;
