import { getAll, create, remove } from '../repositories/watchlistRepo.js';

export async function getWatchlist(userId) {
  return getAll(userId);
}

export async function addToWatchlist(userId, listingId) {
  const item = await create({ userId, listingId });

  if (item) return item;
  else {
    const error = new Error(`Listing ${listingId} not found`);
    error.status = 400;
    throw error;
  }
}

export async function removeFromWatchlist(userId, listingId) {
  const item = await remove(userId, listingId);

  if (item) return;
  else {
    const error = new Error('Listing is not in your watchlist');
    error.status = 404;
    throw error;
  }
}
