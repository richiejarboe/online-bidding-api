import express from 'express';

import {
  getAllListingsHandler,
  getListingByIdHandler,
  createListingHandler,
  updateListingHandler,
  deleteListingHandler,
  closeListingHandler,
} from '../controllers/listingController.js';

import { createBidHandler } from '../controllers/bidController.js';

import {
  validateListingId,
  validateListingsQuery,
  validateCreateListing,
  validateUpdateListing,
} from '../middleware/listingValidators.js';

import { validateCreateBid } from '../middleware/bidValidators.js';

import { authenticate } from '../middleware/authenticate.js';
import { authorizeRoles } from '../middleware/authorizeRoles.js';

const router = express.Router();

router.get('/', validateListingsQuery, getAllListingsHandler);

router.get('/:id', validateListingId, getListingByIdHandler);

router.post(
  '/',
  authenticate,
  authorizeRoles('USER'),
  validateCreateListing,
  createListingHandler,
);

router.put(
  '/:id',
  authenticate,
  validateListingId,
  validateUpdateListing,
  updateListingHandler,
);

router.delete('/:id', authenticate, validateListingId, deleteListingHandler);

router.patch(
  '/:id/status',
  authenticate,
  validateListingId,
  closeListingHandler,
);

router.post(
  '/:id/bids',
  authenticate,
  authorizeRoles('USER'),
  validateListingId,
  validateCreateBid,
  createBidHandler,
);

export default router;
