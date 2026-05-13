// Run from backend/: npm test
// Run from anywhere: npm --prefix "/Applications/workspace/assignment2/comp5347-a2/quiz-game/backend" test

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret-that-is-long-enough-for-validation';
process.env.JWT_EXPIRES_IN = '1h';
process.env.MONGOMS_DOWNLOAD_DIR = './.cache/mongodb-binaries';

const request = require('supertest');
const fs = require('fs');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');
const User = require('../models/User');
const Category = require('../models/Category');
const Question = require('../models/Question');

let mongoServer;

const authHeader = (token) => `Bearer ${token}`;
// authentication testing
const registerUser = async ({
  username = 'testuser',
  email = 'testuser@example.com',
  password = 'password123',
} = {}) => {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ username, email, password });

  return {
    res,
    token: res.body.data?.token,
    user: res.body.data?.user,
  };
};

const createAdminAndLogin = async () => {
  await User.create({
    username: 'adminuser',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
  });

  const res = await request(app)
    .post('/api/auth/admin/login')
    .send({ email: 'admin@example.com', password: 'password123' });

  return res.body.data.token;
};

const seedCategoryWithQuestions = async (categoryName = 'Science') => {
  const category = await Category.create({ categoryName });
  const questions = await Question.insertMany(
    Array.from({ length: 10 }, (_, index) => ({
      category: category._id,
      questionText: `${categoryName} integration question ${index + 1}?`,
      answerOptions: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 'Option B',
    }))
  );

  return { category, questions };
};

beforeAll(async () => {
  const localMongod = ['/opt/homebrew/bin/mongod', '/usr/local/bin/mongod'].find(
    (path) => fs.existsSync(path)
  );
  const binary = localMongod
    ? { systemBinary: localMongod }
    : { version: '7.0.14' };

  mongoServer = await MongoMemoryServer.create({
    binary,
  });
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  if (!mongoose.connection.db) return;
  const collections = await mongoose.connection.db.collections();
  await Promise.all(collections.map((collection) => collection.deleteMany({})));
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('API integration testing', () => {
  test('health endpoint returns the standard success envelope', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      data: { status: 'ok' },
    });
  });

  test('register, login, and auth/me work with JWT authentication', async () => {
    const { res: registerRes, token } = await registerUser();

    expect(registerRes.status).toBe(201);
    expect(registerRes.body.success).toBe(true);
    expect(token).toEqual(expect.any(String));
    expect(registerRes.body.data.user).toMatchObject({
      username: 'testuser',
      email: 'testuser@example.com',
      role: 'user',
    });
    expect(registerRes.body.data.user.password).toBeUndefined();

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'testuser@example.com', password: 'password123' });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.success).toBe(true);
    expect(loginRes.body.data.token).toEqual(expect.any(String));

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', authHeader(loginRes.body.data.token));

    expect(meRes.status).toBe(200);
    expect(meRes.body.success).toBe(true);
    expect(meRes.body.data.user.email).toBe('testuser@example.com');
  });

  test('categories and questions APIs support the admin content workflow', async () => {
    const adminToken = await createAdminAndLogin();

    const createCategoryRes = await request(app)
      .post('/api/categories')
      .set('Authorization', authHeader(adminToken))
      .send({ categoryName: 'Mathematics' });

    expect(createCategoryRes.status).toBe(200);
    expect(createCategoryRes.body.success).toBe(true);
    expect(createCategoryRes.body.data.categoryName).toBe('Mathematics');

    const categoriesRes = await request(app).get('/api/categories');

    expect(categoriesRes.status).toBe(200);
    expect(categoriesRes.body.data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ categoryName: 'Mathematics' }),
      ])
    );

    const categoryId = createCategoryRes.body.data._id;
    const createQuestionRes = await request(app)
      .post('/api/questions')
      .set('Authorization', authHeader(adminToken))
      .send({
        categoryID: categoryId,
        questionText: 'What is 2 + 2?',
        answerOptions: ['3', '4', '5', '6'],
        correctAnswer: '4',
      });

    expect(createQuestionRes.status).toBe(200);
    expect(createQuestionRes.body.success).toBe(true);
    expect(createQuestionRes.body.data.questionText).toBe('What is 2 + 2?');

    const allQuestionsRes = await request(app)
      .get('/api/questions')
      .set('Authorization', authHeader(adminToken));

    expect(allQuestionsRes.status).toBe(200);
    expect(allQuestionsRes.body.data).toHaveLength(1);

    const categoryQuestionsRes = await request(app).get(
      `/api/questions/category/${categoryId}`
    );

    expect(categoryQuestionsRes.status).toBe(200);
    expect(categoryQuestionsRes.body.data).toHaveLength(1);
    expect(categoryQuestionsRes.body.data[0].questionText).toBe(
      'What is 2 + 2?'
    );
  });

  test('quiz, submit attempt, attempts history, and leaderboard work together', async () => {
    const { token } = await registerUser({
      username: 'quizuser',
      email: 'quizuser@example.com',
    });
    const { category, questions } = await seedCategoryWithQuestions('Science');

    const quizRes = await request(app)
      .get(`/api/quiz/category/${category._id}`)
      .set('Authorization', authHeader(token));

    expect(quizRes.status).toBe(200);
    expect(quizRes.body.success).toBe(true);
    expect(quizRes.body.data.totalQuestions).toBe(10);
    expect(quizRes.body.data.questions).toHaveLength(10);
    expect(quizRes.body.data.questions[0].correctAnswer).toBeUndefined();

    const seededById = new Map(
      questions.map((question) => [question._id.toString(), question])
    );
    const answers = quizRes.body.data.questions.map((question) => {
      const seededQuestion = seededById.get(question._id);
      return {
        questionId: question._id,
        selectedOptionIndex: seededQuestion.answerOptions.indexOf(
          seededQuestion.correctAnswer
        ),
      };
    });

    const submitRes = await request(app)
      .post('/api/quiz/submit')
      .set('Authorization', authHeader(token))
      .send({ categoryId: category._id.toString(), answers });

    expect(submitRes.status).toBe(201);
    expect(submitRes.body.success).toBe(true);
    expect(submitRes.body.data).toMatchObject({
      score: 10,
      totalQuestions: 10,
    });

    const attemptsRes = await request(app)
      .get('/api/attempts/all')
      .set('Authorization', authHeader(token));

    expect(attemptsRes.status).toBe(200);
    expect(attemptsRes.body.success).toBe(true);
    expect(attemptsRes.body.data).toHaveLength(1);
    expect(attemptsRes.body.data[0].category.categoryName).toBe('Science');
    expect(attemptsRes.body.data[0].attempts).toHaveLength(1);

    const leaderboardCategoriesRes = await request(app).get('/api/leaderboard');

    expect(leaderboardCategoriesRes.status).toBe(200);
    expect(leaderboardCategoriesRes.body.data).toEqual(
      expect.arrayContaining([expect.objectContaining({ categoryName: 'Science' })])
    );

    const overallLeaderboardRes = await request(app).get(
      '/api/leaderboard/rankings/overall'
    );

    expect(overallLeaderboardRes.status).toBe(200);
    expect(overallLeaderboardRes.body.success).toBe(true);
    expect(overallLeaderboardRes.body.data[0]).toMatchObject({
      username: 'quizuser',
      email: 'q******@example.com',
      totalScore: 10,
      categoryCount: 1,
    });

    const categoryLeaderboardRes = await request(app).get(
      `/api/leaderboard/rankings/category/${category._id}`
    );

    expect(categoryLeaderboardRes.status).toBe(200);
    expect(categoryLeaderboardRes.body.success).toBe(true);
    expect(categoryLeaderboardRes.body.data[0]).toMatchObject({
      username: 'quizuser',
      maxScore: 10,
      totalAttempts: 1,
    });
  });
});

// Edge case testing

describe('Robustness and edge case testing', () => {
  test('leaderboard endpoints return empty arrays when there is no score data', async () => {
    const category = await Category.create({ categoryName: 'Empty Category' });

    const overallRes = await request(app).get('/api/leaderboard/rankings/overall');

    expect(overallRes.status).toBe(200);
    expect(overallRes.body).toEqual({
      success: true,
      data: [],
    });

    const categoryRes = await request(app).get(
      `/api/leaderboard/rankings/category/${category._id}`
    );

    expect(categoryRes.status).toBe(200);
    expect(categoryRes.body).toEqual({
      success: true,
      data: [],
    });
  });

  test('attempts history returns an empty array for a user with no attempts', async () => {
    const { token } = await registerUser({
      username: 'emptyattempts',
      email: 'emptyattempts@example.com',
    });

    const res = await request(app)
      .get('/api/attempts/all')
      .set('Authorization', authHeader(token));

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      data: [],
    });
  });

  test('quiz endpoint rejects a category with fewer than 10 active questions', async () => {
    const { token } = await registerUser({
      username: 'noquestions',
      email: 'noquestions@example.com',
    });
    const category = await Category.create({ categoryName: 'No Questions' });

    const res = await request(app)
      .get(`/api/quiz/category/${category._id}`)
      .set('Authorization', authHeader(token));

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      success: false,
      error: 'need at least 10 active questions in this category',
    });
  });

  test('malformed JSON returns a consistent error response instead of crashing', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email": "broken@example.com",');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      success: false,
      error: 'invalid JSON body',
    });
  });

  test('auth middleware rejects a valid token when the user no longer exists', async () => {
    const { token, user } = await registerUser({
      username: 'deleteduser',
      email: 'deleteduser@example.com',
    });

    await User.findByIdAndDelete(user.id);

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', authHeader(token));

    expect(res.status).toBe(401);
    expect(res.body).toEqual({
      success: false,
      error: 'user no longer exists',
    });
  });

  test('protected APIs reject a corrupted token with the standard error envelope', async () => {
    const res = await request(app)
      .get('/api/attempts/all')
      .set('Authorization', 'Bearer corrupted-token-value');

    expect(res.status).toBe(401);
    expect(res.body).toEqual({
      success: false,
      error: 'invalid or expired token',
    });
  });
});
