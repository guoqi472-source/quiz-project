// backend/routes/question.routes.js

const express = require('express');
const router = express.Router();

const {
  createQuestion,
  getAllQuestions,
  getQuestionsByCategory,
  updateQuestion,
  deleteQuestion
} = require('../controllers/question.controller');

router.post("/", createQuestion);
router.get("/", getAllQuestions);
router.get("/category/:id", getQuestionsByCategory);
router.put("/:id", updateQuestion);
router.delete("/:id", deleteQuestion);

module.exports = router;