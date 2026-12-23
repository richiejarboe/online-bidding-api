import prisma from '../config/db.js';

export async function create(data) {
  try {
    const newBid = await prisma.bid.create({ data });
    return newBid;
  } catch (error) {
    if (error.code === 'P2003') return null;
    throw error;
  }
}
