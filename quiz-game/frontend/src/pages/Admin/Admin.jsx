import { Link } from 'react-router-dom'
import AppShell from '../../components/AppShell'
import { useAuth } from '../../context/useAuth'

function Admin() {
  const { user } = useAuth()

  return (
    <AppShell
      eyebrow="Admin-only route"
      title="Admin access granted"
      description="This page is only reachable when the frontend session is authenticated and the resolved user role is admin."
    >
      <section className="content-grid">
        <article className="panel-card">
          <h2>Admin session</h2>
          <p>
            <strong>{user?.username}</strong> is authenticated as an admin.
          </p>
          <p>
            Category and question write routes on the backend now require the
            same JWT + admin middleware combination.
          </p>
        </article>

        <article className="panel-card">
          <h2>Manage admin accounts</h2>
          <p>
            Promote another admin user. Only the currently signed-in admin can
            create another admin via the dedicated form.
          </p>
          <div className="cta-row">
            <Link className="primary-button" to="/admin/register">
              Create another admin
            </Link>
          </div>
        </article>

        <article className="panel-card">
          <h2>Backend access control now enforced</h2>
          <ul className="feature-list">
            <li>Category create, update, and delete require admin auth</li>
            <li>Question create, list-all, update, and delete require admin auth</li>
            <li>Public category-based question fetch no longer returns correct answers</li>
            <li>Admin login uses a dedicated /api/auth/admin/login endpoint</li>
            <li>Admin registration is gated behind requireAuth + requireAdmin</li>
          </ul>
        </article>
      </section>
    </AppShell>
  )
}

export default Admin
