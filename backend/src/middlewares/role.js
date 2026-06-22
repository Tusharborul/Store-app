import { AppError } from '../utils/asyncHandler.js';

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required', 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission for this action', 403));
    }

    next();
  };
}
