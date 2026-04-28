// backend/routes/category.routes.js

import { Router } from "express";

import { 
  createCategory, 
  getAllCategories,
  updateCategory,
  deleteCategory
} from "../controllers/category.controller";

const router = Router();

router.post('/', createCategory)
router.get('/', getAllCategories)
router.put('/:id', updateCategory)
router.delete('/:id', deleteCategory)

export default router;