const express = require('express');
const { getDashboardInfo } = require('../controllers/dashboard.controller');

const router = express.Router();

/**
 * @openapi
 * /api/dashboard-info:
 *   get:
 *     summary: Get dashboard summary metrics
 *     tags:
 *       - Dashboard
 *     responses:
 *       200:
 *         description: Dashboard metrics retrieved successfully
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
 *                       label:
 *                         type: string
 *                         example: TOTAL QUESTIONS
 *                       value:
 *                         type: number
 *                         example: 150
 *                       unit:
 *                         type: string
 *                         example: ''
 *             examples:
 *               sample:
 *                 value:
 *                   success: true
 *                   data:
 *                     - label: TOTAL QUESTIONS
 *                       value: 150
 *                       unit: ''
 *                     - label: ACTIVE USERS
 *                       value: 42
 *                       unit: ''
 *                     - label: AVG SCORE
 *                       value: 78
 *                       unit: '%'
 *                     - label: CATEGORIES
 *                       value: 12
 *                       unit: ''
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
router.get('/', getDashboardInfo);

module.exports = router;
