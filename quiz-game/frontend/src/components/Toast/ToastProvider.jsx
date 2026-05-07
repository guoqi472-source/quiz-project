import { Toaster } from 'react-hot-toast';
import styles from "./Toast.module.css";

export default function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      reverseOrder={false}
    
      toastOptions={{
        className: styles.enter,
        duration: 4000,
        style: {
          borderRadius: '0.5rem', 
          padding: '12px 16px', 
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)', 
        },
      }}

    />
  );
}