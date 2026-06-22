import { body } from 'express-validator';

const nameRules = body('name')
  .trim()
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be between 20 and 60 characters');

const emailRules = body('email')
  .trim()
  .isEmail()
  .withMessage('Please provide a valid email')
  .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false });

const passwordRules = body('password')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be 8-16 characters')
  .matches(/[A-Z]/)
  .withMessage('Password needs at least one uppercase letter')
  .matches(/[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\;/]/)
  .withMessage('Password needs at least one special character');

const addressRules = body('address')
  .trim()
  .isLength({ max: 400 })
  .withMessage('Address cannot exceed 400 characters')
  .notEmpty()
  .withMessage('Address is required');

export const registerValidator = [
  nameRules,
  emailRules,
  passwordRules,
  addressRules,
];

export const loginValidator = [
  emailRules,
  body('password').notEmpty().withMessage('Password is required'),
];

export const changePasswordValidator = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  passwordRules.withMessage('New password must meet requirements'),
  body('confirmPassword')
    .custom((val, { req }) => val === req.body.password)
    .withMessage('Passwords do not match'),
];

export const adminCreateUserValidator = [
  nameRules,
  emailRules,
  passwordRules,
  addressRules,
  body('role')
    .isIn(['admin', 'user', 'store_owner'])
    .withMessage('Role must be admin, user, or store_owner'),
];

export const createStoreValidator = [
  body('name').trim().notEmpty().withMessage('Store name is required'),
  body('email').trim().isEmail().withMessage('Valid store email required')
    .normalizeEmail({ gmail_remove_dots: false, gmail_remove_subaddress: false }),
  body('address').trim().notEmpty().withMessage('Store address is required'),
  body('ownerId').isInt({ min: 1 }).withMessage('Valid store owner is required'),
];

export const ratingValidator = [
  body('ratingValue')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
];
