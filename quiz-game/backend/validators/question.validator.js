const { z } = require("zod");

const createQuestionSchema = z.object({
  categoryID: z.string().min(1, "categoryID is required"),

  questionText: z
    .string()
    .trim()
    .min(2, "questionText must be at least 2 characters"),

  answerOptions: z
    .array(z.string().trim().min(1, "option cannot be empty"))
    .length(4, "The Question must have exactly 4 answer options"),

  correctAnswer: z
    .string()
    .trim()
    .min(1, "correctAnswer is required"),
  
  isActive: z.boolean().optional().default(true),

}).refine(
  (data) => data.answerOptions.includes(data.correctAnswer),
  {
    message: "correctAnswer must be one of the answerOptions",
    path: ["correctAnswer"],
  }
);

const updateQuestionSchema = z.object({
  categoryID: z.string().optional(),

  questionText: z
    .string()
    .trim()
    .min(2)
    .optional(),

  answerOptions: z
    .array(z.string().trim().min(1))
    .length(4)
    .optional(),

  correctAnswer: z
    .string()
    .trim()
    .optional(),
  
  isActive: z.boolean().optional(),

}).refine(
  (data) => {
    if (!data.answerOptions || !data.correctAnswer){ 
      return true;
    }
    return data.answerOptions.includes(data.correctAnswer);
  },
  {
    message: "correctAnswer must be one of the answerOptions",
    path: ["correctAnswer"],
  }
);

const bulkQuestionSchema = z.object({
  categoryName: z.string().trim().min(1, "categoryName is required"),

  questionText: z
    .string()
    .trim()
    .min(2, "questionText must be at least 2 characters"),

  answerOptions: z
    .array(z.string().trim().min(1, "option cannot be empty"))
    .length(4, "Each question must have exactly 4 answer options"),

  correctAnswer: z
    .string()
    .trim()
    .min(1, "correctAnswer is required"),

  isActive: z.boolean().optional().default(true),
})
.refine(
  (data) => data.answerOptions.includes(data.correctAnswer),
  {
    message: "correctAnswer must be one of the answerOptions",
    path: ["correctAnswer"],
  }
);


const bulkImportQuestionsSchema = z
  .array(bulkQuestionSchema)
  .min(1, "Bulk import requires at least one question");


module.exports = {
  createQuestionSchema,
  updateQuestionSchema,
  bulkImportQuestionsSchema
};