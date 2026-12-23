import express from 'express';

import {
  getWatchlistHandler,
  addToWatchlistHandler,
  removeFromWatchlistHandler,
} from '../controllers/watchlistController.js';

import { validateWatchlistId } from '../middleware/watchlistValidators.js';
import { authenticate } from '../middleware/authenticate.js';

const router = express.Router();

router.get('/', authenticate, getWatchlistHandler);

router.post(
  '/:listingId',
  authenticate,
  validateWatchlistId,
  addToWatchlistHandler,
);

router.delete(
  '/:listingId',
  authenticate,
  validateWatchlistId,
  removeFromWatchlistHandler,
);

export default router;
