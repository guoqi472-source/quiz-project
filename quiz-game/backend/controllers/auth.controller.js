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
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    return 'email format is invalid';
  }
  if (typeof password !== 'string' || password.length < 8) {
    return 'password must be at least 8 characters';
  }
  return null;
};

const createUserWithRole = async (req, res, role) => {
  const { username, email, password } = req.body;
  const validationError = validateRegistrationInput({ username, email, password });
  if (validationError) return sendError(res, 400, validationError);

  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) return sendError(res, 409, 'username or email already in use');

  const user = await User.create({ username, email, password, role });
  const token = signToken(user);
  return sendSuccess(res, { token, user: user.toSafeJSON() }, 201);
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
    return await createUserWithRole(req, res, 'admin');
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};

const loginWithRole = async (req, res, expectedRole) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return sendError(res, 400, 'email and password are required');
  }
  if (typeof email !== 'string' || typeof password !== 'string') {
    return sendError(res, 400, 'email and password must be strings');
  }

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
