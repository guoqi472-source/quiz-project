import styles from './ErrorBar.module.css'
import STATE from '../../lib/editor/editorState.js';

function ErrorBar({ validateMessageArray = [], formatMessageArray = [], state, isDirty }) {
  const hasFormatErrors = formatMessageArray.length > 0;
  const hasValidationErrors = validateMessageArray.length > 0;

  if (!hasFormatErrors && !hasValidationErrors) {
    return (
      <div className={`${styles.errorBar} ${styles.noError}`}>
        {state === STATE.EDIT ? <p>Edit JSON above - then click <i>FORMAT</i></p> : null} 
        {state === STATE.FORMAT ? <p>Click <i>VALIDATE</i> to check your input before importing json</p> : null} 
        {state === STATE.VALIDATE ? <p>Click <i>IMPORT</i> to import your questions</p> : null} 
      </div>
    );
  }

  const errors = hasFormatErrors ? formatMessageArray : validateMessageArray;
  const title = hasFormatErrors ? 'Format Errors' : 'Validation Errors';
  const hasErrors = hasFormatErrors || hasValidationErrors;

  return (
    <div className={`${styles.errorBar} ${hasErrors ? styles.hasErrors : styles.noError}`}>
      <div className={styles.header}>
        <span className={styles.title}>{title} {isDirty ? " - (may be outdated)" : ''}</span>
        <span className={styles.count}>{errors.length}</span>
      </div>

      <ul className={styles.list}>
        {errors.map((error, index) => (
          <li key={index} className={styles.item}>
            <div className={styles.meta}>
              <span>Index: <b>{error.index}</b></span>
              <span>Field: <b>{error.field}</b></span>
            </div>
            <div className={styles.message}>
              {error.message}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ErrorBar
