exports.sendSuccess = (res, data, status = 200) =>
  res.status(status).json({ success: true, data });

exports.sendError = (res, status, error) =>
  res.status(status).json({ success: false, error });