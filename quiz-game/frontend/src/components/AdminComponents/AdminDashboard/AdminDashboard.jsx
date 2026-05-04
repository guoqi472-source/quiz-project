import styles from "./AdminDashboard.module.css"
import { useEffect, useState } from "react";
import { getDashboardInfo } from "../../../lib/api";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect( () => {
    async function fetchDashboardInfo() {
      try {
        setLoading(true);

        const data = await getDashboardInfo();
        
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardInfo();
  }, []);

  const cards = data ?? [];

  if (loading) {
    return <section className={styles.container}>Loading dashboard...</section>;
  }
  if (error) {
    return <section className={styles.container}>{error}</section>;
  }

  return (
    <section className={styles.container}>
      {cards.map((card) => (
        <div key={card.label} className={styles.card}>
          <div className={styles.label}>{card.label}</div>
          <div className={styles.value}>{card.value}{card.unit}</div>
          <div className={styles.underline}></div>
        </div>
      ))}
    </section>
  )
}

export default AdminDashboard
