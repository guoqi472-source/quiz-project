import injectIndexIntoJsonArray from './injectIndexIntoJsonArray';

const formatJsonEditor = async (
	editor, 
	updateStats, 
	setIsDirty, 
	setFormatError, 
	setValue, setState, STATE
) => {
	try {
		const text = editor.getValue();

		const updated = injectIndexIntoJsonArray(text);

		editor.setValue(updated);

		setValue(updated);
		updateStats(updated);

		await editor.getAction('editor.action.formatDocument').run();
		setState(STATE.FORMAT)
		setIsDirty(false);
	} catch (error) {
		setFormatError([{
			index: '😵',
			field: "—",
			message: error.message,
		}])
	}
};

export default formatJsonEditor;