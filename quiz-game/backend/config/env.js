// backend/config/env.js
//
// Startup environment validation. Run once before opening DB or HTTP
// connections so the process fails loudly when the deployment is
// missing required variables or still using the .env.example placeholder.

const PLACEHOLDER_JWT_SECRET = 'replace-me-with-a-long-random-string';
const MIN_JWT_SECRET_LENGTH = 32;

const validateEnv = () => {
  const errors = [];
  const { JWT_SECRET } = process.env;

  if (!JWT_SECRET) {
    errors.push(
      'JWT_SECRET is missing. Set it in backend/.env (see backend/.env.example).'
    );
  } else if (JWT_SECRET === PLACEHOLDER_JWT_SECRET) {
    errors.push(
      'JWT_SECRET is still the example placeholder. Replace it with a real secret in backend/.env.'
    );
  } else if (JWT_SECRET.length < MIN_JWT_SECRET_LENGTH) {
    errors.push(
      `JWT_SECRET must be at least ${MIN_JWT_SECRET_LENGTH} characters long. Edit backend/.env and try again.`
    );
  }

  if (errors.length > 0) {
    console.error('\n[startup] Refusing to start due to insecure environment:\n');
    for (const message of errors) {
      console.error('  - ' + message);
    }
    console.error('\nSee backend/.env.example for the expected format.\n');
    process.exit(1);
  }
};

module.exports = { validateEnv };
