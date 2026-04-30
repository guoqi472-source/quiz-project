import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="panel-card">
      <h2>Page not found</h2>
      <p>The route you asked for does not exist in this build.</p>
      <Link className="primary-button" to="/">
        Return home
      </Link>
    </section>
  )
}

export default NotFound
