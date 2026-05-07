const Category = require("../models/Category");
const Attempt = require("../models/Attempts");
const User = require("../models/User");
const { sendSuccess, sendError } = require('../utils/response');

const getCategories = async (req, res) => {
    try {
        const categories = await Category.getAllCategories();
        return sendSuccess(res, categories);
    } catch (error) {
        return sendError(res, 500, 'Error fetching categories: ' + error.message);
    }
};

const getLeaderboardByCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        // Validate category exists
        const category = await Category.findById(categoryId);
        if (!category) {
            return sendError(res, 404, 'Category not found');
        }

        // Get all attempts for this category, grouped by user and calculate average score
        const leaderboard = await Attempt.aggregate([
            { $match: { category: require('mongoose').Types.ObjectId(categoryId) } },
            {
                $group: {
                    _id: '$user',
                    avgScore: { $avg: '$score' },
                    totalAttempts: { $sum: 1 },
                    maxScore: { $max: '$score' }
                }
            },
            { $sort: { avgScore: -1 } },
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
                    avgScore: { $round: ['$avgScore', 2] },
                    maxScore: '$maxScore',
                    totalAttempts: 1
                }
            }
        ]);

        return sendSuccess(res, leaderboard);
    } catch (error) {
        return sendError(res, 500, 'Error fetching leaderboard: ' + error.message);
    }
};

module.exports = {
    getCategories,
    getLeaderboardByCategory
}