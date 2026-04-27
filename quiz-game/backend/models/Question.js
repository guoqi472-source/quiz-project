// backend/models/Question.js

import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    questionText: { 
      type: String, 
      required: true 
    },
    answerOptions: {
      type: [String],
      validate: [(array) => array.length === 4, "The Question must have 4 answer options."],
      required: true
    },
    correctAnswer: {
      type: String,
      required: true
    }, 
    isActive: {
      type: Boolean,
      default: true
    },
  }, { timestamps: true } 
)

export default mongoose.model("Question", questionSchema);