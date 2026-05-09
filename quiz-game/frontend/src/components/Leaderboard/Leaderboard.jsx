import { useEffect, useState } from 'react';
import { apiRequest } from '../../lib/api';
import styles from './Leaderboard.module.css';

export default function Leaderboard() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories();
    // Load overall leaderboard initially
    fetchOverallLeaderboard();
  }, []);

  // Fetch category leaderboard when category is selected
  useEffect(() => {
    if (selectedCategory) {
      fetchCategoryLeaderboard();
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      setError('');
      const data = await apiRequest('/leaderboard');
      setCategories(data);
    } catch (err) {
      setError('Failed to load categories');
      console.error(err);
    }
  };

  const fetchOverallLeaderboard = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await apiRequest('/leaderboard/rankings/overall');
      setLeaderboard(data);
    } catch (err) {
      setError('Failed to load overall leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategoryLeaderboard = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await apiRequest(`/leaderboard/rankings/category/${selectedCategory}`);
      setLeaderboard(data);
    } catch (err) {
      setError('Failed to load category leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    if (!value) {
      // If cleared, load overall leaderboard
      fetchOverallLeaderboard();
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Leaderboard</h1>

      {/* Category Dropdown */}
      <div className={styles.categorySelector}>
        <label htmlFor="category-select" className={styles.label}>Select Category: </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={handleCategoryChange}
          className={styles.dropdown}
        >
          <option value="">-- All Categories (Total Score) --</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.categoryName}
            </option>
          ))}
        </select>
      </div>

      {/* Error Message */}
      {error && <div className={styles.errorMessage}>{error}</div>}

      {/* Leaderboard Table */}
      {loading ? (
        <div className={styles.loading}>Loading leaderboard...</div>
      ) : (
        <div className={styles.tableWrapper}>
          {leaderboard.length > 0 ? (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>{selectedCategory ? 'Best Score' : 'Total Score'}</th>
          
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry, index) => (
                  <tr key={entry.userId} className={index < 3 ? styles[`rank${index + 1}`] : ''}>
                    <td className={styles.rankCell}>
                      {index === 0 && <span className={styles.medal}>🥇</span>}
                      {index === 1 && <span className={styles.medal}>🥈</span>}
                      {index === 2 && <span className={styles.medal}>🥉</span>}
                      {index >= 3 && <span>{index + 1}</span>}
                    </td>
                    <td className={styles.cell}>{entry.username}</td>
                    <td className={styles.cell}>{entry.email}</td>
                    <td className={styles.scoreCell}>{selectedCategory ? entry.maxScore : entry.totalScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className={styles.noData}>
              {selectedCategory 
                ? 'No one has attempted this category yet' 
                : 'No leaderboard data available'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
