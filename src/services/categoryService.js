import {
  getAll,
  getById,
  create,
  update,
} from '../repositories/categoryRepo.js';

export async function getAllCategories() {
  return getAll();
}

export async function getCategoryById(id) {
  const category = await getById(id);

  if (category) return category;
  else {
    const error = new Error(`Category ${id} not found`);
    error.status = 404;
    throw error;
  }
}

export async function createCategory(data) {
  return create(data);
}

export async function updateCategory(id, data) {
  const updatedCategory = await update(id, data);

  if (updatedCategory) return updatedCategory;
  else {
    const error = new Error(`Category ${id} not found`);
    error.status = 404;
    throw error;
  }
}
