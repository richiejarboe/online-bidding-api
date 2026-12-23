import prisma from '../config/db.js';

export async function getAll({
  status,
  categoryId,
  sortBy,
  order,
  offset,
  limit,
}) {
  const conditions = {};

  if (status) {
    conditions.status = status;
  }

  if (categoryId) {
    conditions.categoryId = categoryId;
  }

  return prisma.listing.findMany({
    where: conditions,
    orderBy: { [sortBy]: order },
    skip: offset,
    take: limit,
    include: {
      seller: { select: { id: true, name: true } },
      category: { select: { id: true, name: true } },
    },
  });
}

export async function getById(id) {
  return prisma.listing.findUnique({
    where: { id },
    include: {
      seller: { select: { id: true, name: true } },
      category: { select: { id: true, name: true } },
      bids: { orderBy: { amount: 'desc' } },
    },
  });
}

export async function create(data) {
  try {
    return await prisma.listing.create({
      data,
      include: {
        seller: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
      },
    });
  } catch (error) {
    if (error.code === 'P2003') return null;
    throw error;
  }
}

export async function update(id, data) {
  try {
    return await prisma.listing.update({
      where: { id },
      data,
      include: {
        seller: { select: { id: true, name: true } },
        category: { select: { id: true, name: true } },
      },
    });
  } catch (error) {
    if (error.code === 'P2025') return null;
    if (error.code === 'P2003') {
      const err = new Error('Category not found');
      err.status = 400;
      throw err;
    }
    throw error;
  }
}

export async function remove(id) {
  try {
    return await prisma.listing.delete({ where: { id } });
  } catch (error) {
    if (error.code === 'P2025') return null;
    throw error;
  }
}

export async function close(id, highestBidId) {
  try {
    return await prisma.$transaction(async (tx) => {
      await tx.listing.update({
        where: { id, status: 'OPEN' },
        data: { status: 'SOLD' },
      });

      await tx.bid.updateMany({
        where: { listingId: id },
        data: { status: 'REJECTED' },
      });

      await tx.bid.update({
        where: { id: highestBidId },
        data: { status: 'ACCEPTED' },
      });

      return tx.listing.findUnique({
        where: { id },
        include: {
          seller: { select: { id: true, name: true } },
          category: { select: { id: true, name: true } },
          bids: { orderBy: { amount: 'desc' } },
        },
      });
    });
  } catch (error) {
    if (error.code === 'P2025') return null;
    throw error;
  }
}
