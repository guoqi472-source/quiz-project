// backend/routes/question.routes.js

const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');

const {
  createQuestion,
  getAllQuestions,
  getQuestionsByCategory,
  updateQuestion,
  deleteQuestion,
  bulkImportQuestions
} = require('../controllers/question.controller');

/**
 * @openapi
 * /api/questions:
 *   post:
 *     summary: Create a new question
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Questions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - categoryID
 *               - questionText
 *               - answerOptions
 *               - correctAnswer
 *             properties:
 *               categoryID:
 *                 type: string
 *                 example: 64f1a2b3c4d5e6f789012345
 *               questionText:
 *                 type: string
 *                 example: What is the capital of Australia?
 *               answerOptions:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Sydney", "Melbourne", "Canberra", "Perth"]
 *               correctAnswer:
 *                 type: string
 *                 example: Canberra
 *               isActive:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Question created successfully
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
 *                     categoryID:
 *                       type: string
 *                     questionText:
 *                       type: string
 *                     answerOptions:
 *                       type: array
 *                       items:
 *                         type: string
 *                     correctAnswer:
 *                       type: string
 *                     isActive:
 *                       type: boolean
 *
 *       400:
 *         description: Validation error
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
 *                   example: Missing required question fields
 *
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
 *                   example: Internal server error
 */
router.post('/', requireAuth, requireAdmin, createQuestion);

/**
 * @openapi
 * /api/questions:
 *   get:
 *     summary: Get all questions
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Questions
 *     responses:
 *       200:
 *         description: List of questions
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
 *                       category:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                           categoryName:
 *                             type: string
 *                       questionText:
 *                         type: string
 *                       answerOptions:
 *                         type: array
 *                         items:
 *                           type: string
 *                       correctAnswer:
 *                         type: string
 *                       isActive:
 *                         type: boolean
 *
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
 *                   example: Internal server error
 */
router.get('/', requireAuth, requireAdmin, getAllQuestions);

/**
 * @openapi
 * /api/questions/category/{id}:
 *   get:
 *     summary: Get active questions by category (correctAnswer hidden)
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Questions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a2b3c4d5e6f789012345
 *     responses:
 *       200:
 *         description: Questions fetched successfully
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
 *                       category:
 *                         type: object
 *                       questionText:
 *                         type: string
 *                       answerOptions:
 *                         type: array
 *                         items:
 *                           type: string
 *                       isActive:
 *                         type: boolean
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
 *                   example: Internal server error
 */
router.get('/category/:id', requireAuth, getQuestionsByCategory);

/**
 * @openapi
 * /api/questions/{id}:
 *   put:
 *     summary: Update a question
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Questions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a2b3c4d5e6f789012345
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               categoryID:
 *                 type: string
 *                 example: 64f1a2b3c4d5e6f789012345
 *               questionText:
 *                 type: string
 *                 example: What is the capital of Australia?
 *               answerOptions:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Sydney", "Melbourne", "Canberra", "Perth"]
 *               correctAnswer:
 *                 type: string
 *                 example: Canberra
 *               isActive:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Question updated successfully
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
 *                     categoryID:
 *                       type: string
 *                     questionText:
 *                       type: string
 *                     answerOptions:
 *                       type: array
 *                       items:
 *                         type: string
 *                     correctAnswer:
 *                       type: string
 *                     isActive:
 *                       type: boolean
 *       400:
 *         description: Validation error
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
 *                   example: < questionText > is required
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
 *                   example: Internal server error
 */
router.put('/:id', requireAuth, requireAdmin, updateQuestion);

/**
 * @openapi
 * /api/questions/{id}:
 *   delete:
 *     summary: Delete a question
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Questions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 64f1a2b3c4d5e6f789012345
 *     responses:
 *       200:
 *         description: Question deleted successfully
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
 *                   example: Internal server error
 */
router.delete('/:id', requireAuth, requireAdmin, deleteQuestion);

/**
 * @openapi
 * /api/questions/bulk-import:
 *   post:
 *     summary: Bulk import questions
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Questions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               required:
 *                 - categoryName
 *                 - questionText
 *                 - answerOptions
 *                 - correctAnswer
 *               properties:
 *                 categoryName:
 *                   type: string
 *                   example: Math
 *                 questionText:
 *                   type: string
 *                   example: What is the capital of Australia?
 *                 answerOptions:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["Sydney", "Melbourne", "Canberra", "Perth"]
 *                 correctAnswer:
 *                   type: string
 *                   example: Canberra
 *                 isActive:
 *                   type: boolean
 *                   example: true
 *     responses:
 *       201:
 *         description: Bulk import successful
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
 *                       category:
 *                         type: string
 *                       questionText:
 *                         type: string
 *                       answerOptions:
 *                         type: array
 *                         items:
 *                           type: string
 *                       correctAnswer:
 *                         type: string
 *                       isActive:
 *                         type: boolean
 *       400:
 *         description: Validation error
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
 *                   example: Invalid bulk questions.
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
 *                   example: Internal server error
 */
router.post('/bulk-import', requireAuth, requireAdmin, bulkImportQuestions);

module.exports = router;
