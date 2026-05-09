// backend/routes/question.routes.js

const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/admin.middleware');

const {
  createQuestion,
  getAllQuestions,
  getQuestionsByCategory,
  updateQuestion,
  deleteQuestion,
  bulkImportQuestions
} = require('../controllers/question.controller');

router.post('/', requireAuth, requireAdmin, createQuestion);
router.get('/', requireAuth, requireAdmin, getAllQuestions);
router.get('/category/:id', getQuestionsByCategory);
router.put('/:id', requireAuth, requireAdmin, updateQuestion);
router.delete('/:id', requireAuth, requireAdmin, deleteQuestion);
router.post('/bulk-import', requireAuth, requireAdmin, bulkImportQuestions);

module.exports = router;
