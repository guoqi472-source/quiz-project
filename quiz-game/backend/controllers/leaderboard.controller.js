const Category = require("../models/Category");
const Score = require("../models/Score");
const User = require("../models/User");
const { sendSuccess, sendError } = require('../utils/response');
const mongoose = require('mongoose');

/**
 * Email masking helper
 * alice@example.com → a****@example.com
 */
const maskEmail = (email) => {
  if (!email) return '';
  const [name, domain] = email.split('@');
  if (name.length <= 1) return '*@' + domain;
  const masked = name[0] + '*'.repeat(Math.max(4, name.length - 2)) + '@' + domain;
  return masked;
};

const getCategories = async (req, res) => {
    try {
        const categories = await Category.getAllCategories();
        return sendSuccess(res, categories);
    } catch (error) {
        return sendError(res, 500, 'Error fetching categories: ' + error.message);
    }
};

/**
 * Get the overall leaderboard by summing each user's best score per category.
 */
const getOverallLeaderboard = async (req, res) => {
    try {
        // Take each user's best score per category, then sum those scores.
        const leaderboard = await Score.aggregate([
            {
                $sort: { category: 1, score: -1 }
            },
            {
                $group: {
                    _id: {
                        user: '$user',
                        category: '$category'
                    },
                    maxScore: { $first: '$score' }  // Keep only the best score.
                }
            },
            {
                $group: {
                    _id: '$_id.user',
                    totalScore: { $sum: '$maxScore' },
                    categoryCount: { $sum: 1 }
                }
            },
            { $sort: { totalScore: -1 } },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'userInfo'
                }
            },
            { $unwind: '$userInfo' },
            {
                $project: {
                    _id: 0,
                    userId: '$_id',
                    username: '$userInfo.username',
                    email: '$userInfo.email',
                    totalScore: 1,
                    categoryCount: 1
                }
            }
        ]);

        // Mask email addresses before returning leaderboard data.
        const maskedLeaderboard = leaderboard.map(entry => ({
            ...entry,
            email: maskEmail(entry.email)
        }));

        return sendSuccess(res, maskedLeaderboard);
    } catch (error) {
        return sendError(res, 500, 'Error fetching overall leaderboard: ' + error.message);
    }
};

/**
 * Get a category leaderboard showing each user's best score in that category.
 */
const getLeaderboardByCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        // Validate category exists
        const category = await Category.findById(categoryId);
        if (!category) {
            return sendError(res, 404, 'Category not found');
        }

        // Get each user's best score in this category.
        const leaderboard = await Score.aggregate([
            { $match: { category: new mongoose.Types.ObjectId(categoryId) } },
            { $sort: { user: 1, score: -1 } },
            {
                $group: {
                    _id: '$user',
                    maxScore: { $first: '$score' },
                    totalAttempts: { $sum: 1 }
                }
            },
            { $sort: { maxScore: -1 } },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'userInfo'
                }
            },
            { $unwind: '$userInfo' },
            {
                $project: {
                    _id: 0,
                    userId: '$_id',
                    username: '$userInfo.username',
                    email: '$userInfo.email',
                    maxScore: 1,
                    totalAttempts: 1
                }
            }
        ]);

        // Mask email addresses before returning leaderboard data.
        const maskedLeaderboard = leaderboard.map(entry => ({
            ...entry,
            email: maskEmail(entry.email)
        }));

      

        return sendSuccess(res, maskedLeaderboard);
    } catch (error) {
        console.error('[DEBUG] Error in getLeaderboardByCategory:', error);
        return sendError(res, 500, 'Error fetching leaderboard: ' + error.message);
    }
};

module.exports = {
    getCategories,
    getOverallLeaderboard,
    getLeaderboardByCategory
}