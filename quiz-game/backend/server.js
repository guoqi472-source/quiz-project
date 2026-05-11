// backend/server.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { validateEnv } = require('./config/env');
const { errorHandler } = require('./middleware/error.middleware');
const authRoutes = require('./routes/auth.routes');
const categoryRoutes = require('./routes/category.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const questionRoutes = require('./routes/question.routes');
const quizRoutes = require('./routes/quiz.routes');
const usersRoutes = require('./routes/users.routes');

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");


// Fail loudly on insecure or missing environment before touching DB or HTTP.
validateEnv();
const attemptsRoutes = require('./routes/attempts.routes');
const leaderboardRoutes = require('./routes/leaderboard.routes');


const app = express();

connectDB();

// Environment-aware CORS:
// - In development (NODE_ENV !== 'production'), allow any
//   http://localhost:* and http://127.0.0.1:* origin so teammates running
//   on alternate Vite ports keep working without manual config.
// - In production, restrict strictly to process.env.CLIENT_ORIGIN.
//   If CLIENT_ORIGIN is not set in production, CORS rejects everything (fail-closed).
const isProduction = process.env.NODE_ENV === 'production';
const corsOptions = isProduction
  ? { origin: process.env.CLIENT_ORIGIN || false }
  : { origin: [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/] };

app.use(cors(corsOptions));
// Cap JSON bodies at 10kb. The largest legitimate auth payload is the
// register form (four short string fields), well under 1kb in practice;
// 10kb leaves comfortable headroom for any other endpoint while
// shutting down giant-payload DoS at the parser. Bodies above the cap
// surface as a 413 via the global error middleware.
app.use(express.json({ limit: '10kb' }));

app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) =>
  res.json({ success: true, data: { status: 'ok' } })
);

app.use('/api/categories', categoryRoutes);
app.use('/api/dashboard-info', dashboardRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/users', usersRoutes);


if (process.env.NODE_ENV !== "production") {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Global error handler — must be last. Catches JSON parse errors (clean 400)
// and any unhandled exceptions (generic 500, no stack trace echoed).
app.use(errorHandler);

app.use('/api/attempts',attemptsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
