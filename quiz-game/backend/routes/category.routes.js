// backend/routes/category.routes.js

const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');

const { 
  createCategory, 
  getAllCategories,
  updateCategory,
  deleteCategory
} = require("../controllers/category.controller.js");


router.post('/', requireAuth, requireAdmin, createCategory);
router.get('/', getAllCategories);
router.put('/:id', requireAuth, requireAdmin, updateCategory);
router.delete('/:id', requireAuth, requireAdmin, deleteCategory);

module.exports = router;
