import { body, param, query, oneOf } from 'express-validator';
import { handleValidationErrors } from './handleValidationErrors.js';

export const validateListingId = [
  param('id').isInt({ min: 1 }).withMessage('ID must be a positive integer'),

  handleValidationErrors,
];

export const validateListingsQuery = [
  query('status')
    .optional()
    .isIn(['OPEN', 'SOLD'])
    .withMessage('status must be OPEN or SOLD'),

  query('categoryId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('categoryId must be a positive integer'),

  query('sortBy')
    .optional()
    .isIn(['createdAt', 'startingPrice'])
    .withMessage('sortBy must be createdAt or startingPrice'),

  query('order')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('order must be asc or desc'),

  query('offset')
    .optional()
    .isInt({ min: 0 })
    .withMessage('offset must be a non-negative integer'),

  query('limit')
    .optional()
    .isInt({ min: 1 })
    .withMessage('limit must be a positive integer'),

  handleValidationErrors,
];

export const validateCreateListing = [
  body('title')
    .exists({ values: 'falsy' })
    .withMessage('Title is required')
    .bail()
    .isString()
    .withMessage('Title must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title is required'),

  body('startingPrice')
    .exists()
    .withMessage('startingPrice is required')
    .bail()
    .isFloat({ gt: 0 })
    .withMessage('startingPrice must be a number'),

  body('categoryId')
    .exists({ values: 'falsy' })
    .withMessage('categoryId is required')
    .bail()
    .isInt({ min: 1 })
    .withMessage('categoryId must be a positive integer'),

  handleValidationErrors,
];

export const validateUpdateListing = [
  oneOf(
    [
      body('title').exists(),
      body('startingPrice').exists(),
      body('categoryId').exists(),
    ],
    { message: 'At least one listing field must be provided' },
  ),

  body('title')
    .optional()
    .isString()
    .withMessage('Title must be a string')
    .bail()
    .trim()
    .notEmpty()
    .withMessage('Title is required'),

  body('startingPrice')
    .optional()
    .isFloat()
    .withMessage('startingPrice must be a number'),

  body('categoryId')
    .optional()
    .isInt({ min: 1 })
    .withMessage('categoryId must be a positive integer'),

  handleValidationErrors,
];
