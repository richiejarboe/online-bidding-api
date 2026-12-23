import prisma from '../config/db.js';

export async function getAll(userId) {
  return prisma.watchlist.findMany({
    where: { userId },
    include: {
      listing: {
        include: {
          seller: { select: { id: true, name: true } },
          category: { select: { id: true, name: true } },
        },
      },
    },
  });
}

export async function create(data) {
  try {
    return await prisma.watchlist.create({ data });
  } catch (error) {
    if (error.code === 'P2003') return null;
    if (error.code === 'P2002') {
      const err = new Error('Listing is already in watchlist');
      err.status = 409;
      throw err;
    }
    throw error;
  }
}

export async function remove(userId, listingId) {
  try {
    return await prisma.watchlist.delete({
      where: { userId_listingId: { userId, listingId } },
    });
  } catch (error) {
    if (error.code === 'P2025') return null;
    throw error;
  }
}
