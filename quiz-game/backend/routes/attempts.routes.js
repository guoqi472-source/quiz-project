const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { 
  getUserAttempts,
  getAttemptsByCategory,
  getAttemptDetail,
  getAttemptStats
} = require('../controllers/attempts.controller');

// All routes require authentication
router.use(requireAuth);

/**
 * @openapi
 * /api/attempts/all:
 *   get:
 *     summary: Get all attempts for the current user grouped by category
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Attempts
 *     responses:
 *       200:
 *         description: Attempts grouped by category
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
 *                       category:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                           categoryName:
 *                             type: string
 *                           isDefault:
 *                             type: boolean
 *                       attempts:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                             user:
 *                               type: string
 *                             category:
 *                               type: string
 *                             totalQuestions:
 *                               type: number
 *                             score:
 *                               type: number
 *                             createdAt:
 *                               type: string
 *                             updatedAt:
 *                               type: string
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
 *                   example: server error
 */
router.get('/all', getUserAttempts);

/**
 * @openapi
 * /api/attempts/category/{categoryId}:
 *   get:
 *     summary: Get all attempts for a specific category
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Attempts
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a2b3c4d5e6f789012345
 *     responses:
 *       200:
 *         description: Attempts for the category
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
 *                       user:
 *                         type: string
 *                       category:
 *                         type: string
 *                       totalQuestions:
 *                         type: number
 *                       score:
 *                         type: number
 *                       createdAt:
 *                         type: string
 *                       updatedAt:
 *                         type: string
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
 *                   example: server error
 */
router.get('/category/:categoryId', getAttemptsByCategory);

/**
 * @openapi
 * /api/attempts/stats:
 *   get:
 *     summary: Get attempt statistics for the current user
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Attempts
 *     parameters:
 *       - in: query
 *         name: categoryId
 *         required: false
 *         schema:
 *           type: string
 *         description: Optional category filter
 *     responses:
 *       200:
 *         description: Attempt statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       nullable: true
 *                     totalAttempts:
 *                       type: number
 *                       example: 12
 *                     totalCorrect:
 *                       type: number
 *                       example: 94
 *                     averageScore:
 *                       type: number
 *                       example: 7.83
 *                     totalQuestionsAnswered:
 *                       type: number
 *                       example: 120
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
 *                   example: server error
 */
router.get('/stats', getAttemptStats);

/**
 * @openapi
 * /api/attempts/{attemptId}:
 *   get:
 *     summary: Get a single attempt detail
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Attempts
 *     parameters:
 *       - in: path
 *         name: attemptId
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a2b3c4d5e6f789012346
 *     responses:
 *       200:
 *         description: Attempt detail
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     user:
 *                       type: string
 *                     category:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         categoryName:
 *                           type: string
 *                     totalQuestions:
 *                       type: number
 *                     score:
 *                       type: number
 *                     answers:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           question:
 *                             type: object
 *                             properties:
 *                               _id:
 *                                 type: string
 *                               questionText:
 *                                 type: string
 *                               answerOptions:
 *                                 type: array
 *                                 items:
 *                                   type: string
 *                               correctAnswer:
 *                                 type: string
 *                           selectedOptionIndex:
 *                             type: number
 *                           isCorrect:
 *                             type: boolean
 *                           userAnswer:
 *                             type: string
 *                           correctAnswer:
 *                             type: string
 *       403:
 *         description: Unauthorized access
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
 *                   example: Unauthorized access
 *       404:
 *         description: Attempt not found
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
 *                   example: Attempt not found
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
 *                   example: server error
 */
router.get('/:attemptId', getAttemptDetail);

module.exports = router;