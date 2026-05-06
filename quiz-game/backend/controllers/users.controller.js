const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/response');

exports.listUsers = async (req, res) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    return sendSuccess(res, users.map((u) => u.toSafeJSON()));
  } catch (err) {
    console.error(err);
    return sendError(res, 500, 'server error');
  }
};
