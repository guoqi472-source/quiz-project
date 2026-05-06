// backend/routes/quiz.routes.js

const express = require('express');
const { requireAuth } = require('../middleware/auth.middleware');
const {
  getQuizQuestions,
  submitQuizAttempt,
} = require('../controllers/quiz.controller');

const router = express.Router();

router.get('/category/:id', requireAuth, getQuizQuestions);
router.post('/submit', requireAuth, submitQuizAttempt);

module.exports = router;
