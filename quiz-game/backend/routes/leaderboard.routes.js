const express = require('express');
const router = express.Router();
const { getCategories, getOverallLeaderboard, getLeaderboardByCategory } = require('../controllers/leaderboard.controller');

router.get('/', getCategories);
router.get('/rankings/overall', getOverallLeaderboard);
router.get('/rankings/category/:categoryId', getLeaderboardByCategory);

module.exports = router;