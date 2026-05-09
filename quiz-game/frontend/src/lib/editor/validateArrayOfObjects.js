
const validateArrayOfObjects = (editorText) => {
  if (!Array.isArray(editorText)) {
    throw new Error("Validate Failure: Array must be an array");
  }

  editorText.forEach((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`Validate Failure: Invalid item at index ${index}: must be a plain object`);
    }
  });

  return editorText;
};

export default validateArrayOfObjects;