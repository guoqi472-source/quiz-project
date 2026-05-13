// backend/routes/quiz.routes.js

const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const {
  getQuizQuestions,
  submitQuizAttempt,
} = require('../controllers/quiz.controller');

const router = express.Router();

/**
 * @openapi
 * /api/quiz/category/{id}:
 *   get:
 *     summary: Get a randomized quiz for a category
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Quiz
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Category ID
 *         example: 64f1a2b3c4d5e6f789012345
 *     responses:
 *       200:
 *         description: Quiz questions retrieved successfully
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
 *                     category:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         categoryName:
 *                           type: string
 *                     totalQuestions:
 *                       type: number
 *                       example: 10
 *                     questions:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                           question:
 *                             type: string
 *                           answerOptions:
 *                             type: array
 *                             items:
 *                               type: string
 *       400:
 *         description: Bad request (invalid category ID or insufficient questions)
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
 */
router.get('/category/:id', requireAuth, getQuizQuestions);

/**
 * @openapi
 * /api/quiz/submit:
 *   post:
 *     summary: Submit a quiz attempt and return the final score
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Quiz
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - categoryId
 *               - answers
 *             properties:
 *               categoryId:
 *                 type: string
 *                 description: The category ID for the quiz
 *                 example: 64f1a2b3c4d5e6f789012345
 *               answers:
 *                 type: array
 *                 description: Array of answers with question IDs and selected options
 *                 items:
 *                   type: object
 *                   required:
 *                     - questionId
 *                     - selectedOptionIndex
 *                   properties:
 *                     questionId:
 *                       type: string
 *                       example: 64f1a2b3c4d5e6f789012346
 *                     selectedOptionIndex:
 *                       type: integer
 *                       minimum: 0
 *                       maximum: 3
 *                       example: 0
 *     responses:
 *       201:
 *         description: Quiz submitted successfully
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
 *                     attemptId:
 *                       type: string
 *                     score:
 *                       type: number
 *                       example: 8
 *                     totalQuestions:
 *                       type: number
 *                       example: 10
 *       400:
 *         description: Bad request (invalid input, missing fields, or validation errors)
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
 */
router.post('/submit', requireAuth, submitQuizAttempt);

module.exports = router;
