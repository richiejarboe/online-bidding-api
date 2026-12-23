import { createBid } from '../services/bidService.js';

export async function createBidHandler(req, res) {
  const listingId = parseInt(req.params.id);
  const { amount } = req.body;

  const newBid = await createBid({
    amount,
    bidderId: req.user.id,
    listingId,
  });

  res.status(201).json({ ...newBid, amount: Number(newBid.amount) });
}
