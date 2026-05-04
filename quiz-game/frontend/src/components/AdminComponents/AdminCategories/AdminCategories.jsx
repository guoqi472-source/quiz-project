import { getAllCategories } from "../../../lib/api";
import styles from "./AdminCategories.module.css"
import { useState, useEffect } from "react";

function AdminCategories() {
  const [value, setValue] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect( () => {
    async function fetchAllCategories() {
      try {
        setLoading(true);

        const data = await getAllCategories();
        
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAllCategories();
  }, []);

  const categories = data ?? [];

  if (loading) {
    return <section className={styles.container}>Loading Categories...</section>;
  }
  if (error) {
    return <section className={styles.container}>{error}</section>;
  }
  
  return (
    <section className={styles.container}>
      <div className={styles.createCategory}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Create category... << STILL NEEDS TO BE IMPLEMENTED >>"
          className={styles.input}
        />

        <button> Create </button>
      </div>
      <div className={styles.categoryList}>
        {categories.map((category) => (
          <div key={category.id} className={styles.card}>
            {category.categoryName}
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminCategories
