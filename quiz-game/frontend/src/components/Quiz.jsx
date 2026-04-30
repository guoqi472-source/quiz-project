import AppShell from './AppShell'
import { useAuth } from '../context/useAuth'

export default function Quiz() {
  const { user } = useAuth()

  return (
    <AppShell
      eyebrow="Protected route"
      title="Player area unlocked"
      description="This page is intentionally behind authentication so the eventual quiz flow can rely on a confirmed user session."
    >
      <section className="content-grid">
        <article className="panel-card">
          <h2>Session confirmed</h2>
          <p>
            Signed in as <strong>{user?.username}</strong> with the{' '}
            <strong>{user?.role}</strong> role.
          </p>
          <p>
            The quiz mechanics can plug into this route next without rebuilding
            the auth foundation.
          </p>
        </article>

        <article className="panel-card">
          <h2>What is ready here</h2>
          <ul className="feature-list">
            <li>JWT-backed session restored from localStorage</li>
            <li>Automatic validation through the /api/auth/me endpoint</li>
            <li>Frontend route protection before quiz content renders</li>
          </ul>
        </article>
      </section>
    </AppShell>
  )
}
