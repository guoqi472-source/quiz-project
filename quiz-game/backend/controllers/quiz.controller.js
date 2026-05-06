// backend/controllers/quiz.controller.js

const mongoose = require('mongoose');
const Category = require('../models/Category');
const Question = require('../models/Question');
const Score = require('../models/Score');
const { sendSuccess, sendError } = require('../utils/response');

const MIN_QUIZ_QUESTIONS = 6;
const MAX_QUIZ_QUESTIONS = 10;

const getRandomIntInclusive = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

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

    if (totalAvailable < MIN_QUIZ_QUESTIONS) {
      return sendError(res, 400, 'not enough active questions in this category');
    }

    const maxQuestions = Math.min(MAX_QUIZ_QUESTIONS, totalAvailable);
    const quizLength = getRandomIntInclusive(MIN_QUIZ_QUESTIONS, maxQuestions);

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

    if (
      answers.length < MIN_QUIZ_QUESTIONS ||
      answers.length > MAX_QUIZ_QUESTIONS
    ) {
      return sendError(
        res,
        400,
        'quiz length must be between 6 and 10 answers'
      );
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

    const attempt = await Score.create({
      user: req.user._id,
      category: categoryId,
      totalQuestions: answers.length,
      score,
      answers: scoredAnswers,
    });

    return sendSuccess(
      res,
      {
        attemptId: attempt._id,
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
