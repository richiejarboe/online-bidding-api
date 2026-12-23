import {
  getAll,
  getById,
  create,
  update,
  remove,
  close,
} from '../repositories/listingRepo.js';

export async function getAllListings(options) {
  return getAll(options);
}

export async function getListingById(id) {
  const listing = await getById(id);
  if (listing) return listing;
  else {
    const error = new Error(`Listing ${id} not found`);
    error.status = 404;
    throw error;
  }
}

export async function createListing(data) {
  const newListing = await create(data);
  if (newListing) return newListing;
  else {
    const error = new Error('Category not found');
    error.status = 400;
    throw error;
  }
}

export async function updateListing(id, userId, data) {
  const listing = await getListingById(id);

  if (listing.sellerId !== userId) {
    const error = new Error('You cannot update this listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Sold listings cannot be updated');
    error.status = 400;
    throw error;
  }

  const updatedListing = await update(id, data);
  if (updatedListing) return updatedListing;
  else {
    const error = new Error(`Listing ${id} not found`);
    error.status = 404;
    throw error;
  }
}

export async function deleteListing(id, user) {
  const listing = await getListingById(id);

  if (listing.sellerId !== user.id && user.role !== 'ADMIN') {
    const error = new Error('You cannot delete this listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Sold listings cannot be deleted');
    error.status = 400;
    throw error;
  }

  const deletedListing = await remove(id);
  if (!deletedListing) {
    const error = new Error(`Listing ${id} not found`);
    error.status = 404;
    throw error;
  }
}

export async function closeListing(id, userId) {
  const listing = await getListingById(id);

  if (listing.sellerId !== userId) {
    const error = new Error('You cannot close this listing');
    error.status = 403;
    throw error;
  }

  if (listing.status !== 'OPEN') {
    const error = new Error('Listing is already sold');
    error.status = 400;
    throw error;
  }

  if (listing.bids.length === 0) {
    const error = new Error('Cannot close a listing without bids');
    error.status = 400;
    throw error;
  }

  const closedListing = await close(id, listing.bids[0].id);

  if (closedListing) return closedListing;
  else {
    const error = new Error('Listing is already sold');
    error.status = 400;
    throw error;
  }
}
