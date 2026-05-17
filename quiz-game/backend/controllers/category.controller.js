// backend/controllers/category.controller.js
const validate = require("../utils/validate");
const { sendSuccess, sendError } = require('../utils/response');
const Category = require('../models/Category');
const { createCategorySchema, updateCategorySchema } = require("../validators/category.validator");

/**
 * Create a new category
 * @access Private (Admin)
 * @route POST /api/categories
 */
const createCategory = async (req, res) => {
  try {
    const validation = validate(createCategorySchema, req.body);

    if (!validation.success) { return sendError(res, 400, validation.error); }

    const { categoryName } = validation.data;

    const category = await Category.createCategory({ categoryName });
    
    return sendSuccess(res, category, 201);

  } catch(error) {
    return sendError(res, 500, error.message);
  }
}

/**
 * Get all categories
 * @access Public
 * @route GET /api/categories
 */
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.getAllCategories();
    return sendSuccess(res, categories, 200);
  } catch (error) { 
    return sendError(res, 500, error.message);
  }
};

/**
 * Update category
 * @access Private (Admin)
 * @route PUT /api/categories/:id
 */
const updateCategory = async (req, res) => {
  try {
    const validation = validate(updateCategorySchema, req.body);

    if (!validation.success) { return sendError(res, 400, validation.error); }

    const { categoryName } = validation.data;

    const category = await Category.updateCategoryName( req.params.id, { categoryName } );

    return sendSuccess(res, category, 200);

  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Delete category
 * @access Private (Admin)
 * @route DELETE /api/categories/:id
 */
const deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const category = await Category.deleteCategory(id);

    return sendSuccess(res, category, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
};