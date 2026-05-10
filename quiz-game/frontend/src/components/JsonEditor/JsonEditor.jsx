import Editor from '@monaco-editor/react';
import { useRef, useState } from 'react';
import styles from './JsonEditor.module.css'
import EditorHeader from './EditorHeader';
import STATE from '../../lib/editor/editorState.js';
import ErrorBar from './ErrorBar';
import validateQuestions from "../../lib/editor/editorValidation.js"

import formatJsonEditor from '../../lib/editor/formatJsonEditor.js'
import { displayToast } from '../Toast/displayToast.jsx';
import { createBulkQuestions } from '../../lib/api.js'
import { useTheme } from '../../context/ThemeContext/useTheme'

const example = `[
  {
    "questionText": "...",
    "category": "...",
		"answerOptions": [
      "Answer Option 1",
      "Answer Option 2",
      "Answer Option 3",
      "Answer Option 4"
    ],
    "correctAnswer": "Answer Option 1",
    "isActive": true
  }
]`;

export default function JsonEditor() {
	const { theme } = useTheme();

	const editorRef = useRef(null);

	const [value, setValue] = useState(example);

	const [state, setState] = useState(STATE.EDIT);	
	const [isDirty, setIsDirty] = useState(false);

	const [formatError, setFormatError] = useState([])
	const [validateResult, setValidateResult] = useState([]);

  const [createLoading, setCreateLoading] = useState(false);

	const [codeInfo, setCodeInfo] = useState(() => ({
		lines: example.split('\n').length,
  	chars: example.length,
		items: null,
	}));

	const onMount = (editor) => {
		editorRef.current = editor;
	}

	const updateStats = (text) => {
    const lines = text.split('\n').length;
    const chars = text.length;
    setCodeInfo({ lines, chars });
  };

	const formatJson = () => {
		clearError();

		const editor = editorRef.current;
    if (!editor) { 	return; }

		formatJsonEditor(
			editor, 
			updateStats, 
			setIsDirty,
			setFormatError, 
			setValue, 
			setState, 
			STATE);
	}

	
	const validate = () => {
		clearError();

		const text = editorRef.current.getValue();

		const result = validateQuestions(text);


		if (result.success) {
			const parsed = JSON.parse(text);

			setCodeInfo(prev => ({
				...prev,
				items: parsed.length,
			}));

      setState(STATE.VALIDATE);
      setIsDirty(false);
      setValidateResult([]);
			
    } else {
      setValidateResult(result.error);
    }

	}

	const clearError = () => {
		setFormatError([]);
		setValidateResult([]);
	}

	const handleSubmit = async () => {
		const editor = editorRef.current;
  	if (!editor) return;

		const confirm = window.confirm(
			"Are you sure you want to submit all questions?"
		);

		if (!confirm) return;

		try{
			setCreateLoading(true);
			setState(STATE.SUBMIT);

			const text = editor.getValue();
    	const parsed = JSON.parse(text);

			const updated = parsed.map(({ category, ...rest }) => ({
				...rest,
				categoryName: category,
			}));

			await createBulkQuestions(updated)
			displayToast("success", "All questions created successfully");

			editor.setValue(example);

			setValue(example);

			setCodeInfo({
				lines: example.split('\n').length,
				chars: example.length,
				items: null,
			});

			setFormatError([]);
			setValidateResult([]);

			setIsDirty(false);

			setState(STATE.EDIT);
			
		} catch (error) {
			displayToast("error", error.message);
			setState(STATE.VALIDATE);
		} finally {
			setCreateLoading(false);
		}
	} 


  return (
		<div className={styles.container}>
			<div>
				<EditorHeader theme={theme} codeInfo={codeInfo} state={state}  />
				
				<Editor 
					className={styles.editor}
					height="50vh" 
					defaultLanguage="json" 
					theme={(theme === 'dark') ? 'vs-dark' : 'vs'}
					onMount={onMount}
					value={value}
					onChange={
						(value) => {
							const txt = value ?? '';
							setValue(txt); 
							updateStats(txt);
							setState(STATE.EDIT);
							setIsDirty(true);
						}
					}
					options={{
						padding: { top: 20, },
						minimap: { enabled: true },
						automaticLayout: true,
						fontSize: 16,
						formatOnPaste: true,
						formatOnType: true,
            fontLigatures: true,
            scrollBeyondLastLine: false,
            lineNumbers: 'on',
            renderLineHighlight: 'gutter',
            cursorBlinking: 'phase',
            smoothScrolling: true,
            bracketPairColorization: { enabled: true },
					}}
				/>
			
			<ErrorBar 
				validateMessageArray={validateResult} 
				formatMessageArray={formatError} 
				state={state} 
				isDirty={isDirty}
			/>
			
			<div className={styles.actionBar}>
				<button 
					className={`${state === STATE.EDIT ? styles.active : ""}`}
  				disabled={state !== STATE.EDIT}
					onClick={() => {formatJson();}}
				>
					FORMAT
				</button>

				<button 
					className={`${state === STATE.FORMAT ? styles.active : ""}`}
  				disabled={state !== STATE.FORMAT || isDirty}
					onClick={() => {validate();}}
				>
						VALIDATE
				</button>
				
				<button 
					className={`${state === STATE.VALIDATE ? styles.active : ""}`}
  				disabled={state !== STATE.VALIDATE || isDirty || createLoading}
					onClick={() => handleSubmit()}
				>
					Import
				</button>

			</div>
			</div>
		</div>

  )
}