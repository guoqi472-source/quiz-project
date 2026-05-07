const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { createAttempt, getUserAttempts } = require('../controllers/attempts.controller');
const Attempts = require('../models/Attempts');

module.exports = router;

router.post('/addAttempt', createAttempt);