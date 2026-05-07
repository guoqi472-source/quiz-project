import { useEffect, useState } from 'react';
import { apiRequest } from '../../lib/api';
import './Leaderboard.css';

export default function Leaderboard() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch leaderboard when category is selected
  useEffect(() => {
    if (selectedCategory) {
      fetchLeaderboard();
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      setError('');
      const data = await apiRequest('/leaderboard');
      setCategories(data);
      // Set first category as default
      if (data.length > 0) {
        setSelectedCategory(data[0]._id);
      }
    } catch (err) {
      setError('Failed to load categories');
      console.error(err);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await apiRequest(`/leaderboard/category/${selectedCategory}`);
      setLeaderboard(data);
    } catch (err) {
      setError('Failed to load leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="leaderboard-container">
      <h1>Leaderboard</h1>

      {/* Category Dropdown */}
      <div className="category-selector">
        <label htmlFor="category-select">Select Category: </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-dropdown"
        >
          <option value="">-- Choose a category --</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.categoryName}
            </option>
          ))}
        </select>
      </div>

      {/* Error Message */}
      {error && <div className="error-message">{error}</div>}

      {/* Leaderboard Table */}
      {loading ? (
        <div className="loading">Loading leaderboard...</div>
      ) : (
        <div className="leaderboard-table-wrapper">
          {leaderboard.length > 0 ? (
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Avg Score</th>
                  <th>Max Score</th>
                  <th>Attempts</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry, index) => (
                  <tr key={entry.userId} className={index < 3 ? `rank-${index + 1}` : ''}>
                    <td className="rank">
                      {index === 0 && <span className="medal">🥇</span>}
                      {index === 1 && <span className="medal">🥈</span>}
                      {index === 2 && <span className="medal">🥉</span>}
                      {index >= 3 && <span>{index + 1}</span>}
                    </td>
                    <td>{entry.username}</td>
                    <td>{entry.email}</td>
                    <td className="score">{entry.avgScore}%</td>
                    <td className="score">{entry.maxScore}%</td>
                    <td>{entry.totalAttempts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-data">No attempts yet for this category</p>
          )}
        </div>
      )}
    </div>
  );
}
