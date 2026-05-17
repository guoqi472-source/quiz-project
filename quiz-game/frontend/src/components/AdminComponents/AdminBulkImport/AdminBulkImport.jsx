import JsonEditor from "../../JsonEditor/JsonEditor"
import styles from "./AdminBulkImport.module.css"
import { useState, useRef, useEffect  } from "react";
import cards from './exampleCards'

function AdminBulkImport() {

  const [open, setOpen] = useState(true);

  const editorRef = useRef(null);
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    if (hasScrolledRef.current) return;

    const timer = setTimeout(() => {
      editorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      hasScrolledRef.current = true;
    }, 500);

    return () => clearTimeout(timer);
  }, [open]);

  return (
    <section className={styles.container}>

      <div className={styles.importGuide}>
        <button 
          className={styles.clickableBar}
          onClick={() => setOpen(prev => !prev)}
        >
          <h2>Guide - How to import Questions</h2>
          <h2 className={`${open ? styles.open : ''}`}>▼</h2>
        </button>
        {open ? 
          (<div className={styles.guideContent}>
            {cards.map((card, index) => (
              <div key={index} className={styles.card}>
                {card.header && <h3>{card.header}</h3>}

                {card.subtext && <p>{card.subtext}</p>}

                {card.list && (
                  <ul>
                    {card.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
                {card.code && <pre>{card.code}</pre>}

                {card.tip && <p>{card.tip}</p>}
              </div>
            ))}
          </div>) 
        : null}
      </div>

      <div ref={editorRef} className={styles.editor}>
        <JsonEditor />
      </div>
      
    </section>
  )
}

export default AdminBulkImport
