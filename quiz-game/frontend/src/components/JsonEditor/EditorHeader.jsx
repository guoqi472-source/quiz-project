import styles from './EditorHeader.module.css'
import STATE from '../../lib/editor/editorState.js';

const steps = [
  { key: STATE.EDIT, label: "Edit", className: styles.edit },
  { key: STATE.FORMAT, label: "Format", className: styles.format },
  { key: STATE.VALIDATE, label: "Validate", className: styles.validate },
  { key: STATE.SUBMIT, label: "Submit", className: styles.submit },
];

function EditorHeader({ dark, setDark, codeInfo, state }) {
  return (
    <div className={styles.header}>
			
			<div className={styles.headerOne}>
				<p><strong>● question.json</strong> - JSON Editor</p>
				<span className={styles.state}>
					{steps.map((step) => (
						<p
						key={step.key}
						className={state === step.key ? styles.active : step.className}
						>
						● {step.label}
						</p>
					))}
				</span>
			</div>

			<div className={styles.headerTwo}>
				<span>
					<p><strong>{codeInfo.lines}</strong> lines</p>
					<p><strong>{codeInfo.chars}</strong> chars</p>
		
					{codeInfo.items &&
						state !== STATE.FORMAT &&
						state !== STATE.EDIT 
						? 
						(	<p>	<strong>{codeInfo.items}</strong> questions</p>	) : null
					}
				</span>

				<button
					onClick={() => setDark((d) => !d)}
				>
					{dark ? '🌙 Dark' : '☀️ Light'}
				</button>
			</div>
    </div>
	)
}

export default EditorHeader
