import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from '../services/watchlistService.js';

function formatWatchlistItem(item) {
  return {
    ...item,
    listing: {
      ...item.listing,
      startingPrice: Number(item.listing.startingPrice),
    },
  };
}

export async function getWatchlistHandler(req, res) {
  const watchlist = await getWatchlist(req.user.id);
  res.status(200).json(watchlist.map(formatWatchlistItem));
}

export async function addToWatchlistHandler(req, res) {
  const listingId = parseInt(req.params.listingId);
  const item = await addToWatchlist(req.user.id, listingId);
  res.status(201).json(item);
}

export async function removeFromWatchlistHandler(req, res) {
  const listingId = parseInt(req.params.listingId);
  await removeFromWatchlist(req.user.id, listingId);
  res.status(204).send();
}
