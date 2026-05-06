import { createCategory, getAllCategories } from "../../../lib/api";
import styles from "./AdminCategories.module.css"
import { useState, useEffect } from "react";

function AdminCategories() {
  const [value, setValue] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState("");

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

  const handleCreateCategory = async (event) => {
    event.preventDefault();

    const trimmedValue = value.trim();
    if (!trimmedValue) {
      setCreateError("Category name cannot be empty.");
      return;
    }

    try {
      setCreateLoading(true);
      setCreateError("");

      const newCategory = await createCategory(trimmedValue);
      setData((prev) => [newCategory, ...(prev ?? [])]);
      setValue("");
    } catch (error) {
      setCreateError(error.message || "Failed to create category");
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading) {
    return <section className={styles.container}>Loading Categories...</section>;
  }
  if (error) {
    return <section className={styles.container}>{error}</section>;
  }
  
  return (
    <section className={styles.container}>
      <form className={styles.createCategory} onSubmit={handleCreateCategory}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Create category..."
          className={styles.input}
          aria-invalid={createError ? "true" : "false"}
        />

        <button type="submit" disabled={createLoading || !value.trim()}>
          {createLoading ? "Creating..." : "Create"}
        </button>
      </form>
      {createError && (
        <p className={`${styles.feedback} ${styles.feedbackError}`}>
          {createError}
        </p>
      )}
      <div className={styles.categoryList}>
        {categories.map((category) => (
          <div key={category._id} className={styles.card}>
            {category.categoryName}
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminCategories
