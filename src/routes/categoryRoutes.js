import express from 'express';

import {
  getAllCategoriesHandler,
  getCategoryByIdHandler,
  createCategoryHandler,
  updateCategoryHandler,
} from '../controllers/categoryController.js';

import {
  validateId,
  validateCreateCategory,
  validateUpdateCategory,
} from '../middleware/categoryValidators.js';

import { authenticate } from '../middleware/authenticate.js';
import { authorizeRoles } from '../middleware/authorizeRoles.js';

const router = express.Router();

router.get('/', getAllCategoriesHandler);

router.get('/:id', validateId, getCategoryByIdHandler);

router.post(
  '/',
  authenticate,
  authorizeRoles('ADMIN'),
  validateCreateCategory,
  createCategoryHandler,
);

router.put(
  '/:id',
  authenticate,
  authorizeRoles('ADMIN'),
  validateId,
  validateUpdateCategory,
  updateCategoryHandler,
);

export default router;
