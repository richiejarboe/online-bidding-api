import prisma from '../config/db.js';

export async function getAll() {
  return prisma.category.findMany();
}

export async function getById(id) {
  return prisma.category.findUnique({ where: { id } });
}

export async function create(data) {
  try {
    const newCategory = await prisma.category.create({ data });
    return newCategory;
  } catch (error) {
    if (error.code === 'P2002') {
      const err = new Error('Category name already exists');
      err.status = 409;
      throw err;
    }
    throw error;
  }
}

export async function update(id, data) {
  try {
    const updatedCategory = await prisma.category.update({
      where: { id },
      data,
    });
    return updatedCategory;
  } catch (error) {
    if (error.code === 'P2025') return null;
    if (error.code === 'P2002') {
      const err = new Error('Category name already exists');
      err.status = 409;
      throw err;
    }
    throw error;
  }
}
