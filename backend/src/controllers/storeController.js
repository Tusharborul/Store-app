import * as storeService from '../services/storeService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listStores = asyncHandler(async (req, res) => {
  const userId = req.user?.role === 'user' ? req.user.id : null;
  const result = await storeService.getStoresList(req.query, userId);
  res.json({ success: true, data: result });
});

export const getStore = asyncHandler(async (req, res) => {
  const userId = req.user?.role === 'user' ? req.user.id : null;
  const store = await storeService.getStoreById(req.params.id, userId);
  res.json({ success: true, data: store });
});

export const ownerDashboard = asyncHandler(async (req, res) => {
  const data = await storeService.getOwnerDashboard(req.user.id);
  res.json({ success: true, data });
});
