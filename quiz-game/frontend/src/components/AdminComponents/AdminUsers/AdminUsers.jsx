import styles from "./AdminUsers.module.css"
import { getAllUsers } from "../../../lib/api";
import { useState, useEffect } from "react";

function AdminUsers() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAllCategories() {
      try {
        setLoading(true);
        const data = await getAllUsers();
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAllCategories();
  }, []);

  const users = data ?? [];

  if (loading) {
    return <section className={styles.container}>Loading Users...</section>;
  }

  if (error) {
    return <section className={styles.container}>{error}</section>;
  }

  return (
    <section className={styles.container}>
      <div className={styles.userList}>
        {users.map((user) => (
          <div key={user.id} className={styles.card}>
            
            <div className={styles.userTop}>
              <span className={styles.username}>{user.username}</span>
              <span className={styles.role}>{user.role}</span>
            </div>

            <div className={styles.email}>
              {user.email}
            </div>

            <div className={styles.userId}>
              <span>ID: {user.id}</span>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminUsers
