import { Link } from "react-router-dom"
import styles from './Navbar.module.css'

function ButtonLink({ to, label, className}) {
  return (
    <Link to={to} className={`${styles[className]}`}>
      {label}
    </Link>
  )
}

export default ButtonLink
