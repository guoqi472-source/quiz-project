import styles from './LeaderboardPage.module.css'
import Leaderboard from '../../components/Leaderboard/Leaderboard'

function LeaderboardPage() {
  return (
    <div className={styles.container}>
      <Leaderboard />
    </div>
  )
}

export default LeaderboardPage