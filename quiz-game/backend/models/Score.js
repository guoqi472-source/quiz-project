// backend/models/Score.js

const mongoose = require('mongoose');

/**
 * Answer Schema
 * Represents a users answer for a single question in a quiz attempt
 */
const answerSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    selectedOptionIndex: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
  },
  { _id: false }
);

/**
 * Score Schema
 * Represents a single quiz attempt by a user
 */
const scoreSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    answers: {
      type: [answerSchema],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Score', scoreSchema);
