// backend/models/Category.js

import mongoose from "mongoose";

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
    }
  }, { timestamps: true }
)

/**
 * Static Method: createCategory
 * Purpose: Creates a new category after validating input.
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
 */
categorySchema.statics.getAllCategories = async function () { return this.find(); };

/**
 * Static Method: updateCategoryName
 * Purpose: Updates the category name that matches the id in the database.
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
 */
categorySchema.statics.deleteCategory = async function (id) {
  const deletedCategory = await this.findByIdAndDelete(id);
  
  if (!deletedCategory) { throw new Error("Failed to delete: category not found."); }

  return deletedCategory;
};

export default mongoose.model("Category", categorySchema);