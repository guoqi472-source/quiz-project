const mongoose = require('mongoose');
const Score = require('../models/Score');
const Question = require('../models/Question');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Get all quiz attempts for the current user grouped by category
 */
const getUserAttempts = async (req, res) => {
  try {
    const userId = req.user._id;
    
    // Get all scores for the user
    const scores = await Score.find({ user: userId })
      .populate('category')
      .populate({
        path: 'answers.question',
        select: 'questionText answerOptions correctAnswer'
      })
      .sort({ createdAt: -1 });
    
    // Group by category
    const groupedAttempts = {};
    scores.forEach(score => {
      const categoryId = score.category._id.toString();
      if (!groupedAttempts[categoryId]) {
        groupedAttempts[categoryId] = {
          category: score.category,
          attempts: []
        };
      }
      groupedAttempts[categoryId].attempts.push(score);
    });

    return sendSuccess(res, Object.values(groupedAttempts), 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Get attempts for a specific category
 */
const getAttemptsByCategory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { categoryId } = req.params;

    const attempts = await Score.find({ user: userId, category: categoryId })
      .populate('category')
      .populate({
        path: 'answers.question',
        select: 'questionText answerOptions correctAnswer'
      })
      .sort({ createdAt: -1 });

    return sendSuccess(res, attempts, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Get a single quiz attempt detail
 */
const getAttemptDetail = async (req, res) => {
  try {
    const userId = req.user._id;
    const { attemptId } = req.params;

    const attempt = await Score.findById(attemptId)
      .populate('category')
      .populate({
        path: 'answers.question',
        select: 'questionText answerOptions correctAnswer'
      });

    if (!attempt) {
      return sendError(res, 404, 'Attempt not found');
    }

    // Verify the attempt belongs to the current user
    if (attempt.user.toString() !== userId.toString()) {
      return sendError(res, 403, 'Unauthorized access');
    }

    // Enhance the response with answer details
    const enrichedAttempt = {
      ...attempt.toObject(),
      answers: attempt.answers.map((answer) => ({
        ...answer,
        userAnswer: answer.question.answerOptions[answer.selectedOptionIndex],
        correctAnswer: answer.question.correctAnswer,
      }))
    };

    return sendSuccess(res, enrichedAttempt, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

/**
 * Get attempt statistics for user
 */
const getAttemptStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const { categoryId } = req.query;

    const matchStage = categoryId 
      ? { $match: { user: mongoose.Types.ObjectId(userId), category: mongoose.Types.ObjectId(categoryId) } }
      : { $match: { user: mongoose.Types.ObjectId(userId) } };

    const stats = await Score.aggregate([
      matchStage,
      {
        $group: {
          _id: categoryId ? '$category' : null,
          totalAttempts: { $sum: 1 },
          totalCorrect: { $sum: '$score' },
          averageScore: { $avg: '$score' },
          totalQuestionsAnswered: { $sum: '$totalQuestions' }
        }
      }
    ]);

    const result = stats[0] || {
      totalAttempts: 0,
      totalCorrect: 0,
      averageScore: 0,
      totalQuestionsAnswered: 0
    };

    return sendSuccess(res, result, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  getUserAttempts,
  getAttemptsByCategory,
  getAttemptDetail,
  getAttemptStats
};
