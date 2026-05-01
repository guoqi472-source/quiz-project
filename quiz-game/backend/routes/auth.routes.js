const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  register,
  login,
  loginAdmin,
  me,
} = require('../controllers/auth.controller');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'too many login attempts, try again later' },
});

router.post('/register', register);
router.post('/login', loginLimiter, login);
router.post('/admin/login', loginLimiter, loginAdmin);
router.get('/me', requireAuth, me);

module.exports = router;
