import styles from './ActionSection.module.css'
import { Link } from 'react-router-dom'

function ActionSection({ scrollTo }) {
  return (
    <section className={styles.actionSection}>
			<div>
				<p>Free to play</p>
				<h1>Enough waiting.</h1>
				<h1>Let's start.</h1>
				<p>Sign up in 30 seconds. No credit card. Just questions and a scoreboard with your name on it</p>
				
				<span>
					<Link to="/register"> Create free account </Link>
					<button onClick={() => scrollTo("categories")}>  Browse topics first  </button>
				</span>
			</div>

		</section>
  )
}

export default ActionSection
