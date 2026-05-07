const express = require('express');
const router = express.Router();
const { getCategories, getLeaderboardByCategory } = require('../controllers/leaderboard.controller');

router.get('/', getCategories);
router.get('/category/:categoryId', getLeaderboardByCategory);

module.exports = router;