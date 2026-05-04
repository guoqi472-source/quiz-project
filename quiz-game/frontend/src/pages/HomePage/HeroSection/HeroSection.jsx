import { Link } from 'react-router-dom'
import styles from "./HeroSection.module.css"
import { useEffect, useState } from "react";
import { getDashboardInfo } from "../../../lib/api"

function HeroSection({ scrollTo }) {
	const [data, setData] = useState(null);


	useEffect( () => {
    async function fetchDashboardInfo() {
      try {
        const data = await getDashboardInfo();
        setData(data);
      } catch (error) {
				console.log(error.message);
      }
    }
    fetchDashboardInfo();
  }, []);

	const cards = data ?? [];

  return (
    <section className={styles.heroSection}>
			<h1>Think</h1>
			<h1>Faster.</h1>
			<h1>Perform Better.</h1>
			<p>Modern way to quiz Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur quam dolorum fuga blanditiis libero in velit! Esse laborum voluptas excepturi in et</p>
			
			<span>
				<Link to="/login">  Play Now </Link>
				<button onClick={() => scrollTo("about")}>About Us</button>
			</span>

			<div className={styles.heroSectionFeatures} id="features">
				{cards.map((card) => (
					<span key={card.label} className={styles.card}>
						<h1>{card.value}{card.unit}</h1>
						<p>{card.label}</p>						
					</span>
				))}
				<span>
					<h1>4.9 ⭐️</h1> 
					<p>Ratings</p>
				</span>
			</div>

		</section>
  )
}

export default HeroSection
