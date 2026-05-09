import { useNavigate } from 'react-router-dom'
import styles from './LeaderboardPage.module.css'
import Leaderboard from '../../components/Leaderboard/Leaderboard'

function LeaderboardPage() {
  const navigate = useNavigate()

  return (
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
  )
}

export default LeaderboardPage