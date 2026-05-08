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

  // express.json({ limit: ... }) raises a payload-too-large error with
  // type === 'entity.too.large' when the request body exceeds the cap.
  // Surface that as a clean 413 in the project envelope rather than
  // letting it fall through to the generic 500 path.
  if (err && err.type === 'entity.too.large') {
    return sendError(res, 413, 'request body is too large');
  }

  // Any other unhandled error: log server-side, respond generically.
  // We do not echo err.message back to clients to avoid leaking internals.
  console.error('[unhandled]', err);
  return sendError(res, 500, 'server error');
};
