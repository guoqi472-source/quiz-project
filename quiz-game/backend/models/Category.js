// backend/models/Category.js

const mongoose = require('mongoose');
const Question = require('./Question');

/**
 * Category Schema
 * Represents the categories of questions in the quiz
 */
const categorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 1,
      maxlength: 30
    },
    isDefault: {
      type: Boolean,
      default: false
    },
  }, { timestamps: true }
)

/**
 * Static Method: createCategory
 * Purpose: Creates a new category after validating input.
 * 
 * @param   {Object} data               The category data
 * @param   {string} data.categoryName  Name of the category
 * @returns {Promise<Object>}           The category document created
 * @throws  {Error}                     If category name is empty or undefined
 */
categorySchema.statics.createCategory = async function (data) {
  const name = data.categoryName?.trim();
  
  // Checks category name exists and is not empty
  if (!name) { throw new Error("Failed to create: category name is required.")}

  return this.create( { categoryName: name } );
}

/**
 * Static Method: getAllCategories
 * Purpose: Fetches all categories from the database.
 * 
 * @returns   {Promise<Object[]>}   An array of all category document
 */
categorySchema.statics.getAllCategories = async function () { return this.find(); };

/**
 * Static Method: findByCategoryName
 * Purpose: Fetches all categories from the database that matches parameter.
 * 
 * @param    {string} data.categoryName  The category name to search of
 * @returns  {Promise<Object[]>}         A category document if found else null
 * @throws   {Error}                     If category name is empty or missing or the category is not found
 */
categorySchema.statics.findByCategoryName = async function (categoryName) {
  const name = categoryName?.trim();

  if (!name) {
    throw new Error("Category name is required.");
  }

  return this.findOne({ categoryName: name });
};

/**
 * Static Method: updateCategoryName
 * Purpose: Updates the category name that matches the id in the database.
 * 
 * @param   {string} id                 The category id
 * @param   {Object} data               The new category data
 * @param   {string} data.categoryName  The new category name
 * @returns {Promise<Object>}           The category document updated
 * @throws  {Error}                     If category name is empty or missing or the category is not found
 */
categorySchema.statics.updateCategoryName = async function (id, data) {
  const newCategoryName = data.categoryName?.trim();

  // Checks new category name exists and is not empty
  if ( !newCategoryName ) {
    throw new Error("Failed to update: category name is required.");
  }

  const updatedCategory = await this.findByIdAndUpdate( id, 
    { categoryName: newCategoryName }, 
    { returnDocument: 'after', runValidators: true } 
  );

  if ( !updatedCategory ) {
    throw new Error("Failed to update: category not found.")
  }

  return updatedCategory;
};

/**
 * Static Method: deleteCategory
 * Purpose: Delets an existing category from the database.
 * 
 * @param   {string} id         The category id
 * @returns {Promise<Object>} The category document that has been deleted
 * @throws  {Error}             If the category is  not found
 */
categorySchema.statics.deleteCategory = async function (id) {

  const category = await this.findById(id);

  if (!category) { throw new Error("Failed to delete: category not found."); }
  if (category.isDefault) { throw new Error("Failed to delete: default category cannot be deleted."); }

  const generalCategory = await this.findOne({ isDefault: true });
  if (!generalCategory) { throw new Error("Database setup failure: default category missing."); }

  await Question.updateMany( { category: id }, { category: generalCategory._id } );

  const deletedCategory = await this.findByIdAndDelete(id);
  
  if (!deletedCategory) { throw new Error("Failed to delete: category not found."); }

  return deletedCategory;
};

module.exports = mongoose.model('Category', categorySchema);
