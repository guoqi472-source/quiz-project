import styles from "./HomePage.module.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import HeroSection from "./HeroSection/HeroSection";
import AboutSection from "./AboutSection/AboutSection";
import CategorySection from "./CategorySection/CategorySection";
import ReviewSection from "./ReviewSection/ReviewSection";
import LeaderboardSection from "./LeaderboardSection/LeaderboardSection";
import ActionSection from "./ActionSection/ActionSection";

function HomePage() {

  const scrollTo = (id) => {
    document.querySelector(`#${id}`)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const navLinks = [
    { id: "features", label: "Features" },
    { id: "categories", label: "Categories" },
    { id: "leaderboard", label: "Leaderboard" },
    { id: "reviews", label: "Reviews" },
  ]

  const authLinks = [
    {
      label: "Sign up",
      to: "/register",
      className: 'primaryButton',
    },
    {
      label: "Log in",
      to: "/login",
      className: 'ghostButton',
    },
  ];

  return (
    <main className="app-layout">

      <Navbar 
        links={navLinks} 
        onScroll={scrollTo} 
        authLinks={authLinks}
      />
      <div className={styles.container}>
        <HeroSection scrollTo={scrollTo}  />

        <AboutSection />

        <CategorySection />

        <LeaderboardSection />

        <ReviewSection />

        <ActionSection scrollTo={scrollTo}  />
      </div>

      <Footer />

    </main>
  )
}

export default HomePage
