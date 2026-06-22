import * as userService from '../services/userService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const register = asyncHandler(async (req, res) => {
  const result = await userService.registerUser(req.body);
  res.status(201).json({ success: true, data: result });
});

export const login = asyncHandler(async (req, res) => {
  const result = await userService.loginUser(req.body.email, req.body.password);
  res.json({ success: true, data: result });
});

export const changePassword = asyncHandler(async (req, res) => {
  await userService.changeUserPassword(
    req.user.id,
    req.body.currentPassword,
    req.body.password
  );
  res.json({ success: true, message: 'Password updated successfully' });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user.id);
  res.json({ success: true, data: user });
});
