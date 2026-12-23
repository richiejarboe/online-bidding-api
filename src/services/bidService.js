import { getListingById } from './listingService.js';
import { create } from '../repositories/bidRepo.js';

export async function createBid(data) {
  const listing = await getListingById(data.listingId);

  if (listing.sellerId === data.bidderId) {
    const error = new Error('You cannot place a bid on your own listing.');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Bids can only be placed on open listings');
    error.status = 400;
    throw error;
  }

  let minimumAmount = listing.startingPrice;

  if (listing.bids.length > 0) {
    minimumAmount = listing.bids[0].amount;
  }

  if (Number(data.amount) <= Number(minimumAmount)) {
    const error = new Error('Bid amount must be higher than the current price');
    error.status = 400;
    throw error;
  }

  const newBid = await create(data);

  if (newBid) return newBid;
  else {
    const error = new Error(`Listing ${data.listingId} not found`);
    error.status = 404;
    throw error;
  }
}
