import { z } from "zod";

const categorySchema = z.object({
  categoryName: z
    .string()
    .trim()
    .min(3, "Category name must be at least 3 characters")
    .max(30, "Category name must be less than 30 characters"),
});

export default categorySchema;