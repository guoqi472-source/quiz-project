// backend/controllers/question.controller.js

const Question = require('../models/Question');

/**
 * Create a new Question
 * @access Private (Admin)
 * @route POST /api/questions
 */
const createQuestion = async (req, res) => {
  try {
    const { categoryID, questionText, answerOptions, correctAnswer } = req.body;

    if (!categoryID || !questionText || !answerOptions || !correctAnswer) {
      return res.status(400).json({ success: false, error: "Missing required question fields" });
    }

    const question = await Question.createQuestion({ categoryID, questionText, answerOptions, correctAnswer });
    return res.status(201).json({ success: true, data: question });

  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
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
    return res.status(200).json({ success: true, data: questions });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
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
    const questions = await Question.find({
      category: id,
      isActive: true,
    })
      .select('-correctAnswer')
      .populate('category');

    return res.status(200).json({ success: true, data: questions });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * Update question
 * @access Private (Admin)
 * @route PUT /api/questions/:id
 */
const updateQuestion = async (req, res) => {
  try {
    const { categoryID, questionText, answerOptions, correctAnswer } = req.body;
    const id = req.params.id;

    const questionData = {};

    if (categoryID) { questionData.categoryID = categoryID; }
    if (questionText) { questionData.questionText = questionText; }
    if (answerOptions) { questionData.answerOptions = answerOptions; }
    if (correctAnswer) { questionData.correctAnswer = correctAnswer; }

    const updatedQuestion = await Question.updateQuestion( id, questionData );

    return res.status(200).json({ success: true, data: updatedQuestion }); 

  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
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

    return res.status(200).json({ success: true, data: question }); 
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message }); 
  }
};

/**
 * Bulk Import Questions
 * @access Private (Admin)
 * @route POST /api/questions/bulk-import
 */
const bulkImportQuestions = async (req, res) => {
  try {
    const bulkQuestions = req.body;
    

    const questions = await Question.bulkImportQuestions(bulkQuestions);

    return res.status(200).json({ success: true, data: questions }); 
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message }); 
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
