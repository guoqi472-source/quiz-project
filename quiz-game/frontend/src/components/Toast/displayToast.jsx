import toast from "react-hot-toast"
import styles from "./Toast.module.css";

export const displayToast = (type, message) => {

	return toast.custom((t) => (
		<>
	
		<div
      className={`
        ${t.visible ? styles.enter : styles.leave} 
        ${styles.container} 
        ${styles[type]}
      `}
    >
      
      <p>{message}</p>
      <button
        onClick={() => toast.remove(t.id)}
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
		</>
	));

}