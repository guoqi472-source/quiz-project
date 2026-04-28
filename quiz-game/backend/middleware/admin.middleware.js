const { sendError } = require('../utils/response');

exports.requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return sendError(res, 403, 'admin access required');
  }
  next();
};