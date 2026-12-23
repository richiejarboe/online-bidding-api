import {
  getAllListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  closeListing,
} from '../services/listingService.js';

function formatListing(listing) {
  const result = { ...listing, startingPrice: Number(listing.startingPrice) };

  if (listing.bids) {
    result.bids = listing.bids.map((bid) => ({
      ...bid,
      amount: Number(bid.amount),
    }));
  }

  return result;
}

export async function getAllListingsHandler(req, res) {
  const {
    status,
    categoryId,
    sortBy = 'createdAt',
    order = 'desc',
    offset = 0,
    limit = 10,
  } = req.query;

  const options = {
    status,
    categoryId: categoryId ? parseInt(categoryId) : undefined,
    sortBy,
    order,
    offset: parseInt(offset),
    limit: parseInt(limit),
  };

  const listings = await getAllListings(options);
  res.status(200).json(listings.map(formatListing));
}

export async function getListingByIdHandler(req, res) {
  const id = parseInt(req.params.id);
  const listing = await getListingById(id);
  res.status(200).json(formatListing(listing));
}

export async function createListingHandler(req, res) {
  const { title, startingPrice, categoryId } = req.body;
  const listing = await createListing({
    title,
    startingPrice,
    categoryId: parseInt(categoryId),
    sellerId: req.user.id,
  });
  res.status(201).json(formatListing(listing));
}

export async function updateListingHandler(req, res) {
  const id = parseInt(req.params.id);
  const { title, startingPrice, categoryId } = req.body;
  const data = {};

  if (title !== undefined) data.title = title;
  if (startingPrice !== undefined) data.startingPrice = startingPrice;
  if (categoryId !== undefined) data.categoryId = parseInt(categoryId);

  const listing = await updateListing(id, req.user.id, data);
  res.status(200).json(formatListing(listing));
}

export async function deleteListingHandler(req, res) {
  const id = parseInt(req.params.id);
  await deleteListing(id, req.user);
  res.status(204).send();
}

export async function closeListingHandler(req, res) {
  const id = parseInt(req.params.id);
  const listing = await closeListing(id, req.user.id);
  res.status(200).json(formatListing(listing));
}
