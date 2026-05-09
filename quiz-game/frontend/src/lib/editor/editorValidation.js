import { z } from "zod";
import { bulkQuestionSchema } from "../questionSchema";

const questionsArraySchema = z.array(bulkQuestionSchema);

const validateQuestions = (JsonText) => {

	try {
		const editorData = JSON.parse(JsonText);

		const result = questionsArraySchema.safeParse(editorData);

		if (result.success) {
			return { success: true, error: [] };
		}
		
		const error = result.error.issues.map((issue) => ({
      index: issue.path[0],
      field: issue.path[1] || "everything",
      message: issue.message,
    }));

		return { success: false, error };

	} catch(error) {
		
		console.log(error)
		return(
			{
				success: false,
				error: [{
					index: -1,
					field: "parse",
					message: "Invalid JSON syntax",
				}]
			});
		}
}

export default validateQuestions;