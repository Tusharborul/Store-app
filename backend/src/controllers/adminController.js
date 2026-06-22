import * as userService from '../services/userService.js';
import * as storeService from '../services/storeService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getStats = asyncHandler(async (_req, res) => {
  const stats = await userService.getDashboardStats();
  res.json({ success: true, data: stats });
});

export const createUser = asyncHandler(async (req, res) => {
  const user = await userService.adminCreateUser(req.body);
  res.status(201).json({ success: true, data: user });
});

export const listUsers = asyncHandler(async (req, res) => {
  const result = await userService.getUsersList(req.query);
  res.json({ success: true, data: result });
});

export const getUser = asyncHandler(async (req, res) => {
  const result = await userService.getUserDetail(req.params.id);
  res.json({ success: true, data: result });
});

export const listStoreOwners = asyncHandler(async (_req, res) => {
  const owners = await userService.getStoreOwners();
  res.json({ success: true, data: owners });
});

export const createStore = asyncHandler(async (req, res) => {
  const store = await storeService.createStore(req.body);
  res.status(201).json({ success: true, data: store });
});

export const listStores = asyncHandler(async (req, res) => {
  const result = await storeService.getStoresList(req.query);
  res.json({ success: true, data: result });
});
