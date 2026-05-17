// backend/controllers/question.controller.js

const Question = require('../models/Question');
const Category = require("../models/Category");
const validate = require("../utils/validate");
const { sendSuccess, sendError } = require("../utils/response");
const { createQuestionSchema, updateQuestionSchema, bulkImportQuestionsSchema } = require("../validators/question.validator");

/**
 * Create a new Question
 * @access Private (Admin)
 * @route POST /api/questions
 */
const createQuestion = async (req, res) => {
  try {
    const validation = validate(createQuestionSchema, req.body);

    if (!validation.success) { return sendError(res, 400, validation.error); }

    const { categoryID, questionText, answerOptions, correctAnswer, isActive } = validation.data;

    const question = await Question.createQuestion({ categoryID, questionText, answerOptions, correctAnswer, isActive });
    
    return sendSuccess(res, question, 201);

  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Get all Questions
 * @access Private (Admin)
 * @route GET /api/questions
 */
const getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.getAllQuestions();
    return sendSuccess(res, questions, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Get all Questions filtered by Category
 * @access Public
 * @route GET /api/questions/category/:id
 */
const getQuestionsByCategory = async (req, res) => {
  try {
    const { id } = req.params;
    
    const questions = await Question.getQuestionsByCategory(id);

    return sendSuccess(res, questions, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Update question
 * @access Private (Admin)
 * @route PUT /api/questions/:id
 */
const updateQuestion = async (req, res) => {
  try {
    
    const validation = validate(updateQuestionSchema, req.body);

    if (!validation.success) { return sendError(res, 400, validation.error); }

    const { categoryID, questionText, answerOptions, correctAnswer, isActive } = validation.data;

    const id = req.params.id;

    const questionData = {};

    if (categoryID) { questionData.categoryID = categoryID; }
    if (questionText) { questionData.questionText = questionText; }
    if (answerOptions) { questionData.answerOptions = answerOptions; }
    if (correctAnswer) { questionData.correctAnswer = correctAnswer; }

    if (typeof isActive === "boolean") { questionData.isActive = isActive; }


    const updatedQuestion = await Question.updateQuestion( id, questionData );

    return sendSuccess(res, updatedQuestion, 200);

  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Delete question
 * @access Private (Admin)
 * @route DELETE /api/questions/:id
 */
const deleteQuestion = async (req, res) => {
  try {
    const id = req.params.id;
    const question = await Question.deleteQuestion(id);

    return sendSuccess(res, question, 200);
  } catch (error) {
    return sendError(res, 500, error.message); 
  }
};


/**
 * Resolve or create categories for bulk questions
 *
 * @param {Object[]} bulkQuestions - Incoming questions JSON array
 * @returns {Promise<Map<string, Object>>} category map
 * @throws {Error} if categoryName is missing in any question
 */
const resolveOrCreateCategoriesMap = async (bulkQuestions) => {
  const categoryMap = new Map();

  for (const question of bulkQuestions) {

    if (!question.categoryName) {
      throw new Error("Failure: Each question must include a categoryName.");
    }

    const name = question.categoryName.trim();

    if (!categoryMap.has(name)) {
      let category = await Category.findByCategoryName(name);

      if (!category) {
        category = await Category.createCategory({ categoryName: name });
      }

      categoryMap.set(name, category);
    }
  }
  return categoryMap;
}

/**
 * Normalize bulk questions into Database insertion format
 *
 * @param {Object[]} bulkQuestions
 * @param {Map<string, Object>} categoryMap
 * @returns {Object[]} normalized questions
 */
const normaliseBulkQuestions = (bulkQuestions, categoryMap) => {

  const result = [];

  for (const question of bulkQuestions) {

    const category = categoryMap.get(question.categoryName.trim());

    if (!category) {
      throw new Error(`Failure: Category mapping failed for: ${question.categoryName}`);
    }

    result.push({
      category: category._id,
      questionText: question.questionText,
      answerOptions: question.answerOptions,
      correctAnswer: question.correctAnswer,
      isActive: question.isActive === undefined ? true : question.isActive,
    });
  }

  return result;
}


/**
 * Bulk Import Questions
 * @access Private (Admin)
 * @route POST /api/questions/bulk-import
 */
const bulkImportQuestions = async (req, res) => {
  try {

    const validation = validate(bulkImportQuestionsSchema, req.body);

    if (!validation.success) { return sendError(res, 400, validation.error); }

    const bulkQuestions = validation.data;

    const categoryMap = await resolveOrCreateCategoriesMap(bulkQuestions);

    const normalisedBulkQuestions = normaliseBulkQuestions(bulkQuestions, categoryMap);
    
    const questions = await Question.bulkImportQuestions(normalisedBulkQuestions);

    return sendSuccess(res, questions, 201);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  createQuestion,
  getAllQuestions,
  getQuestionsByCategory,
  updateQuestion,
  deleteQuestion,
  bulkImportQuestions
};
