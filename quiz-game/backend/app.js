const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/error.middleware');
const authRoutes = require('./routes/auth.routes');
const categoryRoutes = require('./routes/category.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const questionRoutes = require('./routes/question.routes');
const quizRoutes = require('./routes/quiz.routes');
const usersRoutes = require('./routes/users.routes');
const attemptsRoutes = require('./routes/attempts.routes');
const leaderboardRoutes = require('./routes/leaderboard.routes');

const app = express();

// Environment-aware CORS:
// - In development, allow localhost/127.0.0.1 origins on any port.
// - In production, restrict strictly to CLIENT_ORIGIN.
const isProduction = process.env.NODE_ENV === 'production';
const corsOptions = isProduction
  ? { origin: process.env.CLIENT_ORIGIN || false }
  : { origin: [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/] };

app.use(cors(corsOptions));

// Keep request bodies small and surface parser errors through errorHandler.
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
app.use('/api/attempts', attemptsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

if (process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'test') {
  const swaggerUi = require('swagger-ui-express');
  const swaggerSpec = require('./swagger');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Global error handler must be registered after all routes.
app.use(errorHandler);

module.exports = app;
