import { Link, useNavigate, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { useAuth } from "../../context/useAuth";
import { useTheme } from '../../context/ThemeContext/useTheme'
import ButtonLink from "./ButtonLink";
import { useState, useEffect, useRef } from "react";

function Navbar({ links = [], onScroll, authLinks = [] }) {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { toggleTheme, switchPalette, palettes, palette } = useTheme();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
          
          <div className={styles.dropdownContainer} ref={dropdownRef}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => setOpen(prev => !prev)}
              aria-label="Theme Dropdown"
              title="Toggle theme"
            >
              <span aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-palette" viewBox="0 0 16 16">
                  <path d="M8 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m4 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M5.5 7a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m.5 6a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/>
                  <path d="M16 8c0 3.15-1.866 2.585-3.567 2.07C11.42 9.763 10.465 9.473 10 10c-.603.683-.475 1.819-.351 2.92C9.826 14.495 9.996 16 8 16a8 8 0 1 1 8-8m-8 7c.611 0 .654-.171.655-.176.078-.146.124-.464.07-1.119-.014-.168-.037-.37-.061-.591-.052-.464-.112-1.005-.118-1.462-.01-.707.083-1.61.704-2.314.369-.417.845-.578 1.272-.618.404-.038.812.026 1.16.104.343.077.702.186 1.025.284l.028.008c.346.105.658.199.953.266.653.148.904.083.991.024C14.717 9.38 15 9.161 15 8a7 7 0 1 0-7 7"/>
                </svg>
              </span>
            </button>

            {open && (
              <div className={styles.paletteDropdown}>
                {palettes.map(current => (
                  <button
                    key={current}
                    className={`${styles.paletteItem} ${palette === current ? styles.active : ""}`}
                    onClick={() => {
                      switchPalette(current);
                      setOpen(false);
                    }}
                  >
                    {current}
                  </button>
                ))}
              </div>
            )}
          </div>
      
        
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
              {authLinks.map((btn) => (
                <ButtonLink
                  key={btn.to}
                  to={btn.to}
                  label={btn.label}
                  className={btn.className}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
