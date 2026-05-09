// backend/controllers/quiz.controller.js

const mongoose = require('mongoose');
const Category = require('../models/Category');
const Question = require('../models/Question');
const Score = require('../models/Score');
const { sendSuccess, sendError } = require('../utils/response');

const QUIZ_QUESTION_COUNT = 10;

/**
 * Get a randomized quiz for a category
 * @access Private (User)
 * @route GET /api/quiz/category/:id
 */
exports.getQuizQuestions = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendError(res, 400, 'invalid category id');
    }

    const category = await Category.findById(id);
    if (!category) return sendError(res, 404, 'category not found');

    const totalAvailable = await Question.countDocuments({
      category: id,
      isActive: true,
    });

    if (totalAvailable < QUIZ_QUESTION_COUNT) {
      return sendError(
        res,
        400,
        'need at least 10 active questions in this category'
      );
    }

    const quizLength = QUIZ_QUESTION_COUNT;

    const questions = await Question.aggregate([
      {
        $match: {
          category: new mongoose.Types.ObjectId(id),
          isActive: true,
        },
      },
      { $sample: { size: quizLength } },
      { $project: { correctAnswer: 0, __v: 0 } },
    ]);

    return sendSuccess(res, {
      category: { id: category._id, categoryName: category.categoryName },
      totalQuestions: quizLength,
      questions,
    });
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};

/**
 * Submit a quiz attempt and return the final score
 * @access Private (User)
 * @route POST /api/quiz/submit
 */
exports.submitQuizAttempt = async (req, res) => {
  try {
    const { categoryId, answers } = req.body;

    if (!categoryId || !Array.isArray(answers)) {
      return sendError(res, 400, 'categoryId and answers are required');
    }

    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return sendError(res, 400, 'invalid category id');
    }

    if (answers.length !== QUIZ_QUESTION_COUNT) {
      return sendError(res, 400, 'quiz length must be 10 answers');
    }

    const category = await Category.findById(categoryId);
    if (!category) return sendError(res, 404, 'category not found');

    const questionIds = answers.map((answer) => answer.questionId);
    if (questionIds.some((id) => !mongoose.Types.ObjectId.isValid(id))) {
      return sendError(res, 400, 'invalid question id in answers');
    }

    const uniqueIds = new Set(questionIds.map((id) => id.toString()));
    if (uniqueIds.size !== questionIds.length) {
      return sendError(res, 400, 'duplicate questions are not allowed');
    }

    const questions = await Question.find({
      _id: { $in: questionIds },
      category: categoryId,
      isActive: true,
    });

    if (questions.length !== questionIds.length) {
      return sendError(res, 400, 'one or more questions are invalid');
    }

    const questionMap = new Map(
      questions.map((question) => [question._id.toString(), question])
    );

    let score = 0;
    const scoredAnswers = answers.map((answer) => {
      const { questionId, selectedOptionIndex } = answer;

      if (!Number.isInteger(selectedOptionIndex)) {
        throw new Error('selectedOptionIndex must be an integer');
      }

      if (selectedOptionIndex < 0 || selectedOptionIndex > 3) {
        throw new Error('selectedOptionIndex must be between 0 and 3');
      }

      const question = questionMap.get(questionId.toString());
      const selectedOption = question.answerOptions[selectedOptionIndex];
      const isCorrect = selectedOption === question.correctAnswer;

      if (isCorrect) score += 1;

      return {
        question: question._id,
        selectedOptionIndex,
        isCorrect,
      };
    });

    // Create Score record
    const scoreRecord = await Score.create({
      user: req.user._id,
      category: categoryId,
      totalQuestions: answers.length,
      score,
      answers: scoredAnswers,
    });

    return sendSuccess(
      res,
      {
        attemptId: scoreRecord._id,
        score,
        totalQuestions: answers.length,
      },
      201
    );
  } catch (err) {
    console.error(err);
    if (
      err.message === 'selectedOptionIndex must be an integer' ||
      err.message === 'selectedOptionIndex must be between 0 and 3'
    ) {
      return sendError(res, 400, err.message);
    }
    return sendError(res, 500, 'server error');
  }
};
