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
 *         example: 69fb6171370611f30ee3c04c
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
 *                           example: 69fb6171370611f30ee3c04c
 *                         categoryName:
 *                           type: string
 *                           example: General Knowledge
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
 *                             example: 69fb6171370611f30ee3c04f
 *                           category:
 *                             type: string
 *                             example: 69fb6171370611f30ee3c04c
 *                           questionText:
 *                             type: string
 *                             example: What is the capital of Australia?
 *                           answerOptions:
 *                             type: array
 *                             items:
 *                               type: string
 *                               example: Canberra
 *                           isActive:
 *                             type: boolean
 *                             example: true
 *                           createdAt:
 *                             type: string
 *                             example: 2026-05-06T15:42:41.838Z
 *                           updatedAt:
 *                             type: string
 *                             example: 2026-05-13T15:31:40.544Z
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
 *                   example: need at least 10 active questions in this category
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
 *                   example: category not found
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
 *                 example: 69fb6171370611f30ee3c04c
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
 *                       example: 69fb6171370611f30ee3c04f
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
 *                       example: 6a049a1d95b509b4a77af997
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
 *                   example: categoryId and answers are required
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
 *                   example: category not found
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
router.post('/submit', requireAuth, submitQuizAttempt);

module.exports = router;
