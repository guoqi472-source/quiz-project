import { Link, useNavigate, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useAuth } from "../../context/useAuth";
import { useTheme } from '../../context/ThemeContext/useTheme'

function Navbar({ links = [], onScroll }) {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  function isActiveLink(link) {
    const currentPath = location.pathname;
    const linkPath = link.path?.split("#")[0]
    return linkPath === currentPath;
  }

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  const homeHref = isAuthenticated
    ? isAdmin
      ? "/admin"
      : "/user"
    : "/";

  return (
    <nav className={styles.nav} aria-label="Primary">
      <div className={styles.inner}>
        <Link className={styles.brand} to={homeHref}>
          <span className={styles.brandMark}>Q</span>
          <span className={styles.brandText}>Quiz Game</span>
        </Link>

        {links.length > 0 && (
          <ul className={styles.sectionLinks}>
            {links.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  className={`
                    ${styles.sectionLink} 
                    ${ isActiveLink(link) ? styles.active : "" }
                  `}
                  onClick={() => {
                    if (link.path) {
                      navigate(link.path);
                    } else {
                      onScroll?.(link.id);
                    }
                  }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label="Toggle dark and light theme"
            title="Toggle theme"
          >
            <span aria-hidden="true">◐</span>
          </button>

          {isAuthenticated ? (
            <>
              <div className={styles.sessionPill}>
                <span className={styles.sessionName}>{user?.username}</span>
                <span className={styles.sessionRole}>{user?.role}</span>
              </div>
              <button
                type="button"
                className={styles.ghostButton}
                onClick={handleLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              {/* Original order preserved below as comments. The new order
                  puts Sign up first (primary action), then Log in, then a
                  direct link to the admin login portal. */}
              {/*
              <Link className={styles.ghostButton} to="/login">
                Log in
              </Link>
              <Link className={styles.primaryButton} to="/register">
                Sign up
              </Link>
              */}
              <Link className={styles.primaryButton} to="/register">
                Sign up
              </Link>
              <Link className={styles.ghostButton} to="/login">
                Log in
              </Link>
              <Link className={styles.ghostButton} to="/admin/login">
                Admin
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
