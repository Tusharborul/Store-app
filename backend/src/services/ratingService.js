import { Rating, Store } from '../models/index.js';
import { AppError } from '../utils/asyncHandler.js';

export async function submitOrUpdateRating(userId, storeId, ratingValue) {
  const store = await Store.findByPk(storeId);
  if (!store) {
    throw new AppError('Store not found', 404);
  }

  let rating = await Rating.findOne({ where: { userId, storeId } });

  if (rating) {
    rating.ratingValue = ratingValue;
    await rating.save();
  } else {
    rating = await Rating.create({
      userId,
      storeId,
      ratingValue,
    });
  }

  return rating;
}

export async function getUserRatingForStore(userId, storeId) {
  return Rating.findOne({
    where: { userId, storeId },
    attributes: ['id', 'ratingValue', 'updatedAt'],
  });
}
