// backend/middleware/error.middleware.js
//
// Global Express error-handling middleware. Currently focuses on body-parser
// errors so malformed requests get a clean response in the project envelope
// instead of leaking the parser's stack trace and local file paths.

const { sendError } = require('../utils/response');

exports.errorHandler = (err, req, res, next) => {
  // express.json() surfaces JSON syntax errors with type === 'entity.parse.failed'
  // (and the underlying error is a SyntaxError on Node's parser).
  if (
    err &&
    (err.type === 'entity.parse.failed' || err instanceof SyntaxError)
  ) {
    return sendError(res, 400, 'invalid JSON body');
  }

  // Any other unhandled error: log server-side, respond generically.
  // We do not echo err.message back to clients to avoid leaking internals.
  console.error('[unhandled]', err);
  return sendError(res, 500, 'server error');
};
