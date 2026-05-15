import styles from "./ReviewSection.module.css"

function ReviewSection() {
  return (
    <section className={styles.reviewSection} id="reviews">
			<p>Reviews</p>
			<h1>Words from our Players</h1>
			<p> Hear from the people already playing. </p>

			<div className={styles.reviewList}>
				<div className={styles.card}>
					<span>★★★★★</span>
					<p>"Honestly the most fun I've had on a quiz site in years. Choosing a category before each round keeps the questions focused, and the topics are far more varied than I expected. Perfect for a relaxed trivia session."</p>
					<h3>Priya N.</h3>
				</div>
				<div className={styles.card}>
					<span>★★★★★</span>
					<p>"My flatmates and I run trivia night with this every Friday. Randomisation means nobody can game it by remembering a previous run, and the leaderboard keeps the bragging rights honest."</p>
					<h3>Marcus T.</h3>
				</div>
				<div className={styles.card}>
					<span>★★★★★</span>
					<p>"The live leaderboard hooked me from day one. Climbed from rank two-hundred-something to the top fifty in two weeks just from playing during commutes. Great category mix."</p>
					<h3>Lina O.</h3>
				</div>
			</div>
		</section>
  )
}

export default ReviewSection
