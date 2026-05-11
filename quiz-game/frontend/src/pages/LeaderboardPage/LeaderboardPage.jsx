import { useNavigate } from 'react-router-dom'
import styles from './LeaderboardPage.module.css'
import Navbar from '../../components/Navbar/Navbar'
import Leaderboard from '../../components/Leaderboard/Leaderboard'

function LeaderboardPage() {
  const navigate = useNavigate()

  return (
    <div className="app-layout">
      <Navbar />
      <div className={styles.container}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate(-1)}
        >
          Back
        </button>
        <Leaderboard />
      </div>
    </div>
  )
}

export default LeaderboardPage