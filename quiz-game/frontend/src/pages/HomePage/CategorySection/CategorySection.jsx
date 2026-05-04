import styles from './CategorySection.module.css'
import { getAllCategories } from '../../../lib/api'
import { useState, useEffect } from "react";

function CategorySection() {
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

  const categories = data || [];

  if (loading) {
    return <section className={styles.container}>Loading Categories...</section>;
  }
  if (error) {
    return <section className={styles.container}>{error}</section>;
  }

  return (
    <section className={styles.categorySection} id="categories">
      <p>Explore</p>
			<h1> Explore the Categories </h1>
			<p>A wide variety of topics across every subject. Something for every one.</p>
			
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

export default CategorySection
