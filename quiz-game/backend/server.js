// backend/server.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const categoryRoutes = require('./routes/category.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const questionRoutes = require('./routes/question.routes');
const quizRoutes = require('./routes/quiz.routes');
const usersRoutes = require('./routes/users.routes');
const attemptsRoutes = require('./routes/attempts.routes');
const leaderboardRoutes = require('./routes/leaderboard.routes');


const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) =>
  res.json({ success: true, data: { status: 'ok' } })
);

app.use('/api/categories', categoryRoutes);
app.use('/api/dashboard-info', dashboardRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/users', usersRoutes);

app.use('/api/attempts',attemptsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));