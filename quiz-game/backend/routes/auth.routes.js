const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  register,
  registerAdmin,
  login,
  loginAdmin,
  me,
} = require('../controllers/auth.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');
const { sendError } = require('../utils/response');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'too many login attempts, try again later' },
});

// Soft cap on admin-creation traffic from a single IP. Admins are trusted
// but the endpoint creates privileged accounts, so a generous per-hour
// ceiling keeps a compromised or runaway session from minting unlimited
// admins. Threshold is well above any realistic legitimate use.
const adminRegisterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'too many admin registration attempts, try again later',
  },
});

// Whether admin registration via the API is enabled.
// Default behaviour: enabled in development, disabled in production.
// Override explicitly with ENABLE_ADMIN_REGISTRATION=true|false.
const adminRegistrationEnabled = () => {
  const explicit = process.env.ENABLE_ADMIN_REGISTRATION;
  if (explicit === 'true') return true;
  if (explicit === 'false') return false;
  return process.env.NODE_ENV !== 'production';
};

const requireAdminRegistrationEnabled = (req, res, next) => {
  if (!adminRegistrationEnabled()) {
    return sendError(
      res,
      403,
      'admin registration is disabled in this environment'
    );
  }
  next();
};

router.post('/register', register);
router.post('/login', loginLimiter, login);

router.post('/admin/login', loginLimiter, loginAdmin);
router.post(
  '/admin/register',
  adminRegisterLimiter,
  requireAdminRegistrationEnabled,
  requireAuth,
  requireAdmin,
  registerAdmin
);

router.get('/me', requireAuth, me);

module.exports = router;
