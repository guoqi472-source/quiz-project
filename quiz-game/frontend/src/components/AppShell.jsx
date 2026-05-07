import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const navItems = [
  { to: '/', label: 'Home', publicOnly: true },
  { to: '/user', label: 'My Quiz', authOnly: true, role: 'user' },
  { to: '/admin', label: 'Admin', authOnly: true, role: 'admin' },
]

export default function AppShell({
  eyebrow,
  title,
  description,
  children,
}) {
  const navigate = useNavigate()
  const { isAuthenticated, isAdmin, isLoading, logout, user } = useAuth()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div className="app-shell">
      <div className="background-orb orb-left" />
      <div className="background-orb orb-right" />

      <div className="app-surface">
        <header className="site-header">
          <Link className="brand" to="/">
            <span className="brand-mark">Q</span>
            <span>
              <strong>Quiz Game</strong>
              <small>Authentication and access control</small>
            </span>
          </Link>

          <nav className="site-nav">
            {navItems.map((item) => {
              if (item.publicOnly && isAuthenticated) return null
              if (item.authOnly && !isAuthenticated) return null
              if (item.role && item.role !== user?.role) return null

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              )
            })}

            {!isLoading && !isAuthenticated && (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  Register
                </NavLink>
                <NavLink
                  to="/admin/login"
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  Admin
                </NavLink>
              </>
            )}
          </nav>

          <div className="session-panel">
            {isAuthenticated ? (
              <>
                <div className="session-pill">
                  <span>{user?.username}</span>
                  <small>{user?.role}</small>
                </div>
                <button
                  className="ghost-button"
                  type="button"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </>
            ) : (
              <div className="session-pill muted">
                <span>Guest session</span>
                <small>Public routes only</small>
              </div>
            )}
          </div>
        </header>

        <main className="page-wrap">
          <section className="hero-card">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="hero-copy">{description}</p>
          </section>

          {children}
        </main>
      </div>
    </div>
  )
}
