import { z } from "zod";

export const questionSchema = z.object({
  
  category: z.string().min(1, "Category is required"),

  questionText: z
    .string()
    .min(2, "Question must be at least 2 characters")
    .trim(),

  answerOptions: z
    .array(z.string().trim().min(1, "Option cannot be empty"))
    .length(4, "Must have exactly 4 answer options"),

  correctAnswer: z
    .string()
    .trim()
    .min(1, "Correct answer is required"),

  isActive: z.boolean().default(true),
});

export const bulkQuestionSchema = z.object({
  
  category: z.string().min(1, "Category is required"),

  questionText: z
    .string()
    .min(2, "Question must be at least 2 characters")
    .trim(),

  answerOptions: z
    .array(z.string().trim().min(1, "Option cannot be empty"))
    .length(4, "Must have exactly 4 answer options"),

  correctAnswer: z
    .string()
    .trim()
    .min(1, "Correct answer is required"),

  isActive: z.boolean().default(true),
}).superRefine((data, ctx) => {
  if (!data.answerOptions.includes(data.correctAnswer)) {
    ctx.addIssue({
      path: ["correctAnswer"],
      code: z.ZodIssueCode.custom,
      message: "Correct answer must be one of the answer options",
    });
  }
});