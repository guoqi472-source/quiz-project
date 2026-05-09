import validateArrayOfObjects from './validateArrayOfObjects';

const injectIndexIntoJsonArray = (editorText) => {
  const parsed = JSON.parse(editorText);

	const formatValidated = validateArrayOfObjects(parsed)

  const updated = formatValidated.map((item, index) => ({
		index,
    ...item,
  }));

  return JSON.stringify(updated, null, 2);
};

export default injectIndexIntoJsonArray;