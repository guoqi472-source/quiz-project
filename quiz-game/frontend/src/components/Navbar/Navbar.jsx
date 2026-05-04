import style from "./Navbar.module.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth";


function Navbar({ links = [], onScroll }) {

	const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className={style.nav}>
      <span>App Name</span>

			<span>
      {links.map((link) => (
        <button key={link.id} onClick={() => onScroll(link.id)}>
          {link.label}
        </button>
      ))}
			</span>

			<span>
      <button>Dark Light Toggle</button>

      {isAuthenticated ? (
				<>
					<span>Hi, {user.username}</span>
					<button onClick={logout}>Logout</button>
				</>
			) : (
				<Link to="/login">
					<button>Sign-up/Login</button>
				</Link>
			)}
			</span>
    </nav>
  );
}

export default Navbar;