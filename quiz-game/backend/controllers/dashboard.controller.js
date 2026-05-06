// backend/controllers/dashboard.controller.js

const Category = require('../models/Category');
const Question = require('../models/Question');
const Score = require('../models/Score');
const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Get dashboard summary metrics
 * @access Public
 * @route GET /api/dashboard-info
 */
exports.getDashboardInfo = async (req, res) => {
  try {
    const [questionCount, categoryCount, userCount, avgScoreResult] =
      await Promise.all([
        Question.countDocuments(),
        Category.countDocuments(),
        User.countDocuments({ role: 'user' }),
        Score.aggregate([
          {
            $project: {
              scorePercent: {
                $multiply: [
                  { $divide: ['$score', '$totalQuestions'] },
                  100,
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              avgScorePercent: { $avg: '$scorePercent' },
            },
          },
        ]),
      ]);

    const avgScorePercent = avgScoreResult?.[0]?.avgScorePercent ?? 0;
    const avgScoreRounded = Math.round(avgScorePercent);

    return sendSuccess(res, [
      { label: 'TOTAL QUESTIONS', value: questionCount, unit: '' },
      { label: 'ACTIVE USERS', value: userCount, unit: '' },
      { label: 'AVG SCORE', value: avgScoreRounded, unit: '%' },
      { label: 'CATEGORIES', value: categoryCount, unit: '' },
    ]);
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};
