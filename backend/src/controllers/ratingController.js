import * as ratingService from '../services/ratingService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const upsertRating = asyncHandler(async (req, res) => {
  const rating = await ratingService.submitOrUpdateRating(
    req.user.id,
    req.params.storeId,
    req.body.ratingValue
  );
  res.status(201).json({ success: true, data: rating });
});

export const getMyRating = asyncHandler(async (req, res) => {
  const rating = await ratingService.getUserRatingForStore(
    req.user.id,
    req.params.storeId
  );
  res.json({ success: true, data: rating });
});
