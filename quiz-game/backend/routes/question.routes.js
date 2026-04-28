// backend/routes/question.routes.js

import { Router } from "express";

import {
  createQuestion,
  getAllQuestions,
  getQuestionsByCategory,
  updateQuestion,
  deleteQuestion

} from "../controllers/question.controller"

const router = Router();


router.post("/", createQuestion);

router.get("/", getAllQuestions);
router.get("/category/:id", getQuestionsByCategory);
router.put("/:id", updateQuestion);
router.delete("/:id", deleteQuestion);

export default router;