import { Link } from 'react-router-dom'
import AppShell from '../../components/AppShell'
import { useAuth } from '../../context/useAuth'

function AuthPage() {
  const { isAuthenticated, isAdmin, user } = useAuth()

  return (
    <AppShell
      eyebrow="Assignment subsystem"
      title="Authentication and access control"
      description="This branch now covers the Person 1 flow: registration, login, JWT session restore, protected routes, and admin-only frontend access."
    >
      <section className="content-grid">
        <article className="panel-card">
          <h2>Current session</h2>
          {isAuthenticated ? (
            <>
              <p>
                Signed in as <strong>{user?.username}</strong> ({user?.email}).
              </p>
              <p>
                Your role is <strong>{user?.role}</strong>, so the UI can now
                gate player and admin routes cleanly.
              </p>
            </>
          ) : (
            <>
              <p>No active session is loaded right now.</p>
              <p>
                Use the auth pages to create an account or sign back in with a
                saved JWT.
              </p>
            </>
          )}
        </article>

        <article className="panel-card">
          <h2>Quick actions</h2>
          <div className="cta-row">
            {!isAuthenticated && (
              <>
                <Link className="primary-button" to="/register">
                  Register
                </Link>
                <Link className="secondary-button" to="/login">
                  Log in
                </Link>
              </>
            )}

            {isAuthenticated && (
              <>
                <Link className="primary-button" to="/play">
                  Open player route
                </Link>
                {isAdmin && (
                  <Link className="secondary-button" to="/admin">
                    Open admin route
                  </Link>
                )}
              </>
            )}
          </div>
        </article>

        <article className="panel-card">
          <h2>What this branch now covers</h2>
          <ul className="feature-list">
            <li>User model, bcrypt hashing, JWT login/register, and /me lookup</li>
            <li>Login rate limiting on the backend</li>
            <li>Frontend session persistence with Context and useReducer</li>
            <li>Protected player route and admin-only route guarding</li>
          </ul>
        </article>
      </section>
    </AppShell>
  )
}

export default AuthPage
