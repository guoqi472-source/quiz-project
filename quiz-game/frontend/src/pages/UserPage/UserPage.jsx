import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import Quiz from "../../components/Quiz/Quiz";
import { useAuth } from "../../context/useAuth";
import styles from "./UserPage.module.css";

function UserPage() {
  const { user } = useAuth();
  const displayName = user?.username || "player";

  return (
    <main className="app-layout">

      <Navbar />

      <div className={styles.container}>
        <section className={styles.welcomeCard}>
          <p className={styles.eyebrow}>Player session</p>
          <h1 className={styles.welcomeTitle}>
            Welcome back, <span className={styles.welcomeName}>{displayName}</span>.
          </h1>
          <p className={styles.welcomeCopy}>
            Pick a category below to start a new quiz. Your session stays active across
            page reloads, and your answers are scored against the saved key.
          </p>
          <Link to="/attempts" className={styles.attemptsLink}>
            📋 View Your Attempts History
          </Link>
        </section>

        <section className={styles.quizPanel}>
          <Quiz />
        </section>
      </div>

      <Footer />
    </main>
  );
}

export default UserPage;
