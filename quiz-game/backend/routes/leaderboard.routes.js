const express = require('express');
const router = express.Router();
const { getCategories, getOverallLeaderboard, getLeaderboardByCategory } = require('../controllers/leaderboard.controller');

/**
 * @openapi
 * /api/leaderboard:
 *   get:
 *     summary: Get the categories available for leaderboard views
 *     tags:
 *       - Leaderboard
 *     responses:
 *       200:
 *         description: Category list returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 69fb6171370611f30ee3c04c
 *                       categoryName:
 *                         type: string
 *                         example: General Knowledge
 *                       isDefault:
 *                         type: boolean
 *                         example: false
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "Error fetching categories: server error"
 */
router.get('/', getCategories);

/**
 * @openapi
 * /api/leaderboard/rankings/overall:
 *   get:
 *     summary: Get the overall leaderboard
 *     tags:
 *       - Leaderboard
 *     responses:
 *       200:
 *         description: Overall leaderboard returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       userId:
 *                         type: string
 *                         example: 69fb491c21e98478654c0589
 *                       username:
 *                         type: string
 *                         example: player1
 *                       email:
 *                         type: string
 *                         example: p*****@example.com
 *                       totalScore:
 *                         type: number
 *                         example: 7
 *                       categoryCount:
 *                         type: number
 *                         example: 2
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "Error fetching overall leaderboard: server error"
 */
router.get('/rankings/overall', getOverallLeaderboard);

/**
 * @openapi
 * /api/leaderboard/rankings/category/{categoryId}:
 *   get:
 *     summary: Get the leaderboard for a specific category
 *     tags:
 *       - Leaderboard
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         example: 69fb6171370611f30ee3c04c
 *     responses:
 *       200:
 *         description: Category leaderboard returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       userId:
 *                         type: string
 *                         example: 69fb491c21e98478654c0589
 *                       username:
 *                         type: string
 *                         example: player1
 *                       email:
 *                         type: string
 *                         example: p*****@example.com
 *                       maxScore:
 *                         type: number
 *                         example: 7
 *                       totalAttempts:
 *                         type: number
 *                         example: 1
 *       404:
 *         description: Category not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: Category not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "Error fetching leaderboard: server error"
 */
router.get('/rankings/category/:categoryId', getLeaderboardByCategory);

module.exports = router;