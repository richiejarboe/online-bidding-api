import { body } from 'express-validator';
import { handleValidationErrors } from './handleValidationErrors.js';

export const validateCreateBid = [
  body('amount')
    .exists()
    .withMessage('Amount is required')
    .bail()
    .isFloat()
    .withMessage('Amount must be a number'),

  handleValidationErrors,
];
