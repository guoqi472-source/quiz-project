// backend/controllers/category.controller.js

const Category = require('../models/Category');

/**
 * Create a new category
 * @access Private (Admin)
 * @route POST /api/categories
 */
const createCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;
    const category = await Category.createCategory({ categoryName });
    
    return res.status(201).json({ success: true, data: category });

  } catch(error) {
    return res.status(400).json({ success: false, error: error.message });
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
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * Update category
 * @access Private (Admin)
 * @route PUT /api/categories/:id
 */
const updateCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;
    const category = await Category.updateCategoryName( req.params.id, { categoryName } );

    return res.status(200).json({ success: true, data: category }); 

  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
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

    return res.status(200).json({ success: true, data: category }); 
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message }); 
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory
};