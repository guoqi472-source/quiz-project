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
					<p>"I am thoroughly impressed with the quality of this product. It arrived earlier than expected and feels very durable. The design is sleek and it works exactly as described. I’ll definitely be ordering from here again!"</p>
					<h3>User 1</h3>
				</div>
				<div className={styles.card}>
					<span>★★★★★</span>
					<p>"I am thoroughly impressed with the quality of this product. It arrived earlier than expected and feels very durable. The design is sleek and it works exactly as described. I’ll definitely be ordering from here again!"</p>
					<h3>User 13</h3>
				</div>
				<div className={styles.card}>
					<span>★★★★★</span>
					<p>"I am thoroughly impressed with the quality of this product. It arrived earlier than expected and feels very durable. The design is sleek and it works exactly as described. I’ll definitely be ordering from here again!"</p>
					<h3>User 11</h3>
				</div>
			</div>
		</section>
  )
}

export default ReviewSection
