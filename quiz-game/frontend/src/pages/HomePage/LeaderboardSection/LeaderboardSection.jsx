import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../../lib/api';
import styles from './LeaderboardSection.module.css';

function LeaderboardSection() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await apiRequest('/leaderboard/rankings/overall');
      // Only show top 5
      setLeaderboard(data.slice(0, 5));
    } catch (err) {
      setError('Failed to load leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.leaderboardSection} id="leaderboard">
      <div className={styles.content}>
        <p className={styles.subtitle}>Top Players</p>
        <h1>Live Leaderboard</h1>
        <p className={styles.description}>See how you stack up against other players</p>

        {loading && <div className={styles.loading}>Loading leaderboard...</div>}
        {error && <div className={styles.error}>{error}</div>}

        {!loading && !error && leaderboard.length > 0 && (
          <div className={styles.leaderboardPreview}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Player</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry, index) => (
                  <tr key={entry.userId}>
                    <td className={styles.rankCell}>
                      {index === 0 && <span className={styles.medal}>🥇</span>}
                      {index === 1 && <span className={styles.medal}>🥈</span>}
                      {index === 2 && <span className={styles.medal}>🥉</span>}
                      {index >= 3 && <span className={styles.number}>{index + 1}</span>}
                    </td>
                    <td className={styles.playerCell}>{entry.username}</td>
                    <td className={styles.scoreCell}>{entry.totalScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && leaderboard.length === 0 && (
          <p className={styles.noData}>No leaderboard data available yet</p>
        )}

        <Link to="/leaderboard" className={styles.viewButton}>
          View Full Leaderboard
        </Link>
      </div>
    </section>
  );
}

export default LeaderboardSection;
