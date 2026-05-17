// backend/models/Question.js

const mongoose = require('mongoose');

/**
 * Question Schema
 * Represents the questions and its properties in the quiz
 */
const questionSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    questionText: { 
      type: String, 
      required: true,
      trim: true,
      minlength: 2
    },
    answerOptions: {
      type: [String],
      validate: [
        {
          validator: function(array) {
            if ( array.length === 4 ) { return true; }
            return false;
          },
          message: "The Question must have 4 answer options."
        },
        {
          validator: function(array) {
            for ( let options of array ) {
              if ( options.trim() === "" ) { return false; }
            }
            return true;
          },
          message: "The Options cannot be empty."
        },
      ],
      required: true
    },
    correctAnswer: {
      type: String,
      required: true,
      trim: true
    }, 
    isActive: {
      type: Boolean,
      default: true
    },
  }, { timestamps: true } 
)

/**
 * Static Method: createQuestion
 * Purpose: Creates a new question after validating input.
 * 
 * @param   {Object} data                   The question data
 * @param   {string} data.categoryID        The ID of the category that the question belongs to
 * @param   {string} data.questionText      The question
 * @param   {string[]} data.answerOptions   The array of four options
 * @param   {Boolean} data.correctAnswer    The correct answer
 * @returns {Promise<Object>}               The question document that is created
 * @throws  {Error}                         If the param fields are missing
 */
questionSchema.statics.createQuestion = async function (data) {
  const { categoryID, questionText, answerOptions, correctAnswer, isActive } = data;

  return this.create( {
    category: categoryID, 
    questionText: questionText, 
    answerOptions: answerOptions, 
    correctAnswer: correctAnswer, 
    isActive: isActive,
  });
}

/**
 * Static Method: getAllQuestions
 * Purpose: Fetches all questions from the database with category details
 * 
 * @returns   {Promise<Object[]>}   An array of all question document with category details
 */
questionSchema.statics.getAllQuestions = async function () {
  return this.find().populate("category");
};

/**
 * Static Method: getQuestionsByCategory
 * Purpose: Fetches all questions from the database of a specific category
 * 
 * @param   {string} categoryId   The category ID to filter the questions to retrieve
 * @returns {Promise<Object[]>}   An array of all question documents in a specific category
 * @throws  {Error}               If the categoryId is missing
 */
questionSchema.statics.getQuestionsByCategory = async function (categoryId) {
  if (!categoryId) {
    throw new Error("Category ID is required.");
  }
  return this.find({ category: categoryId }).populate("category");
};

/**
 * Static Method: updateQuestion
 * Purpose: Updates the question that matches the id in the database.
 * 
 * @param   {string} id                     The question id
 * @param   {Object} data                   The new question data
 * @param   {string} data.categoryID        The category id
 * @param   {string} data.questionText      The question
 * @param   {string[]} data.answerOptions   The array of four options
 * @param   {Boolean} data.correctAnswer    The correct answer
 * @returns {Promise<Object>}               The question document updated
 * @throws  {Error}                         If the question is not found
 */
questionSchema.statics.updateQuestion = async function (id, data) {

  const { categoryID, questionText, answerOptions, correctAnswer, isActive } = data;

  const questionData = {};

  if (categoryID) { questionData.category = categoryID; }
  if (questionText) { questionData.questionText = questionText; }
  if (answerOptions) { questionData.answerOptions = answerOptions; }
  if (correctAnswer) { questionData.correctAnswer = correctAnswer; }
  if (typeof isActive === "boolean") { questionData.isActive = isActive; }

  const updatedQuestion = await this.findByIdAndUpdate( 
    id, 
    questionData,
    { returnDocument: "after", 
      runValidators: true 
    } 
  );

  if (!updatedQuestion) {
    throw new Error("Failed to update: question to update not found.");
  }
  return updatedQuestion;
};

/**
 * Static Method: deleteQuestion
 * Purpose: Delets an existing question from the database.
 * 
 * @param   {string} id         The question id
 * @returns {Promise<Object>}   The question document that has been deleted
 * @throws  {Error}             If the question is  not found
 */
questionSchema.statics.deleteQuestion = async function (id) {
  const deletedQuestion = await this.findByIdAndDelete(id);

  if (!deletedQuestion) {
    throw new Error("Failed to delete: question to delete not found.");
  }
  return deletedQuestion;
};

/**
 * Static Method: bulkImportQuestions
 * Purpose: Creates all and questions that are in parameter.
 *          Creates any new categories that are linked with the questions. 
 * 
 * @param   {Object[]} questionsData         All the questions
 * @returns {Promise<Object>}                All the created question document
 * @throws  {Error}                          If the question or category creation fails
 */
questionSchema.statics.bulkImportQuestions = async function (bulkQuestions) {
  
  const questionsCreated = await this.insertMany(bulkQuestions);
  
  return questionsCreated;

}

module.exports = mongoose.model('Question', questionSchema);
