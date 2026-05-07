import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandLine}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandMark}>Q</span>
            <span className={styles.brandText}>Quiz Game</span>
          </Link>
          <span className={styles.tagline}>
            Test your knowledge across categories.
          </span>
        </div>

        <div className={styles.metaLine}>
          <span>COMP5347 Group Assignment</span>
          <span aria-hidden="true" className={styles.dot}>·</span>
          <span>&copy; {year} Quiz Game</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
