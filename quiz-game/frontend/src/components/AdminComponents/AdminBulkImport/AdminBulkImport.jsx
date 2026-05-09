import JsonEditor from "../../JsonEditor/JsonEditor"
import styles from "./AdminBulkImport.module.css"

function AdminBulkImport() {

  return (
    <section className={styles.container}>

      <div className={styles.editor}>
        <JsonEditor />
      </div>
      
    </section>
  )
}

export default AdminBulkImport
