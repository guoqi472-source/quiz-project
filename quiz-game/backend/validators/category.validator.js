// backend/validators/category.validator.js

const { z } = require("zod");

const categoryNameSchema = z
  .string()
  .trim()
  .min(1, "categoryName is required")
  .max(30, "categoryName cannot exceed 30 characters");

const createCategorySchema = z.object({
  categoryName: categoryNameSchema,
});

const updateCategorySchema = z.object({
  categoryName: categoryNameSchema,
});

module.exports = {
  createCategorySchema,
  updateCategorySchema,
};