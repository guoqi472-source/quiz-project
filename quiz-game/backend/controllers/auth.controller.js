const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const signToken = (user) =>
  jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );

const validateRegistrationInput = ({ username, email, password }) => {
  if (!username || !email || !password) {
    return 'username, email, and password are required';
  }
  if (typeof username !== 'string') {
    return 'username must be a string';
  }
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    return 'email format is invalid';
  }
  if (typeof password !== 'string' || password.length < 8) {
    return 'password must be at least 8 characters';
  }
  return null;
};

const createUserWithRole = async (req, res, role, options = {}) => {
  const { issueToken = true } = options;

  const { username: rawUsername, email: rawEmail, password } = req.body;
  const validationError = validateRegistrationInput({
    username: rawUsername,
    email: rawEmail,
    password,
  });
  if (validationError) return sendError(res, 400, validationError);

  // Normalize before the duplicate check so 'Foo@Bar.com ' and 'foo@bar.com'
  // collide rather than slipping through to create duplicate accounts.
  // The User schema applies the same trim/lowercase on save, so the values
  // we query on match the values that will be stored.
  const username = rawUsername.trim();
  const email = rawEmail.trim().toLowerCase();

  if (username.length < 3 || username.length > 30) {
    return sendError(res, 400, 'username must be between 3 and 30 characters');
  }

  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) return sendError(res, 409, 'username or email already in use');

  // Wrap the create() so a duplicate-key race (two near-simultaneous
  // creations slipping past the findOne pre-check) surfaces as the same
  // 409 the pre-check returns, rather than bubbling out as a generic 500.
  let user;
  try {
    user = await User.create({ username, email, password, role });
  } catch (err) {
    if (err && err.code === 11000) {
      return sendError(res, 409, 'username or email already in use');
    }
    throw err;
  }

  // Default behaviour issues a fresh token for the freshly-created user
  // (so /register can sign the new user in immediately). The admin-create
  // path opts out via { issueToken: false } because the *creating* admin
  // already has a session and the new admin will sign in separately, so
  // echoing the token only widens the surface for shoulder-surfing or
  // network-log capture.
  const responseData = { user: user.toSafeJSON() };
  if (issueToken) {
    responseData.token = signToken(user);
  }
  return sendSuccess(res, responseData, 201);
};

exports.register = async (req, res) => {
  try {
    return await createUserWithRole(req, res, 'user');
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};

exports.registerAdmin = async (req, res) => {
  try {
    return await createUserWithRole(req, res, 'admin', { issueToken: false });
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};

const loginWithRole = async (req, res, expectedRole) => {
  const { email: rawEmail, password } = req.body;
  if (!rawEmail || !password) {
    return sendError(res, 400, 'email and password are required');
  }
  if (typeof rawEmail !== 'string' || typeof password !== 'string') {
    return sendError(res, 400, 'email and password must be strings');
  }

  // Normalize email so 'Foo@Bar.com' and 'foo@bar.com' resolve to the same
  // stored account (schema saves emails lowercase + trimmed).
  const email = rawEmail.trim().toLowerCase();

  const user = await User.findOne({ email });
  if (!user) return sendError(res, 401, 'invalid credentials');

  const ok = await user.comparePassword(password);
  if (!ok) return sendError(res, 401, 'invalid credentials');

  if (user.role !== expectedRole) {
    const message =
      expectedRole === 'admin'
        ? 'this account does not have admin access'
        : 'admin accounts must use the admin login page';
    return sendError(res, 403, message);
  }

  const token = signToken(user);
  return sendSuccess(res, { token, user: user.toSafeJSON() });
};

exports.login = async (req, res) => {
  try {
    return await loginWithRole(req, res, 'user');
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};

exports.loginAdmin = async (req, res) => {
  try {
    return await loginWithRole(req, res, 'admin');
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};

exports.me = async (req, res) => {
  return sendSuccess(res, { user: req.user.toSafeJSON() });
};
