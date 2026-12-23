import { param } from 'express-validator';
import { handleValidationErrors } from './handleValidationErrors.js';

export const validateWatchlistId = [
  param('listingId')
    .isInt({ min: 1 })
    .withMessage('listingId must be a positive integer'),

  handleValidationErrors,
];
