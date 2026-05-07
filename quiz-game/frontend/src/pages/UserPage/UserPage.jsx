import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import Quiz from "../../components/Quiz/Quiz";
import { useAuth } from "../../context/useAuth";
import styles from "./UserPage.module.css";

function UserPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.username || "player";

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <main className="app-layout">

      <Navbar />

      <div className={styles.container}>
        <section className={styles.welcomeCard}>
          <div className={styles.welcomeText}>
            <p className={styles.eyebrow}>Player session</p>
            <h1 className={styles.welcomeTitle}>
              Welcome back, <span className={styles.welcomeName}>{displayName}</span>.
            </h1>
            <p className={styles.welcomeCopy}>
              Pick a category below to start a new quiz. Your session is signed in
              as <strong>{user?.email}</strong> and stays active across page reloads.
            </p>
          </div>

          <div className={styles.welcomeMeta}>
            <div className={styles.sessionPill}>
              <span>{displayName}</span>
              <small>{user?.role || "user"}</small>
            </div>
            <button
              type="button"
              className={styles.ghostButton}
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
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
