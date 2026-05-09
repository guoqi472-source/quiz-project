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
 * GET /attempts/all
 * Get all attempts for the current user grouped by category
 */
router.get('/all', getUserAttempts);

/**
 * GET /attempts/category/:categoryId
 * Get all attempts for a specific category
 */
router.get('/category/:categoryId', getAttemptsByCategory);

/**
 * GET /attempts/stats
 * Get attempt statistics for current user
 * Query: ?categoryId=<optional>
 */
router.get('/stats', getAttemptStats);

/**
 * GET /attempts/:attemptId
 * Get a single attempt detail
 */
router.get('/:attemptId', getAttemptDetail);

module.exports = router;