const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendError } = require('../utils/response');

exports.requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return sendError(res, 401, 'missing token');

    const payload = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    });
    const user = await User.findById(payload.userId);
    if (!user) return sendError(res, 401, 'user no longer exists');

    req.user = user;
    next();
  } catch (err) {
    return sendError(res, 401, 'invalid or expired token');
  }
};