import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import styles from './LoginPage.module.css'
import { useAuth } from '../../context/useAuth'

const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  async function onSubmit(values) {
    setServerError('')
    try {
      const user = await login(values)
      const fallbackPath = user.role === 'admin' ? '/admin' : '/user'
      const destination = location.state?.from || fallbackPath
      navigate(destination, { replace: true })
    } catch (error) {
      setServerError(error.message || 'Unable to sign you in')
    }
  }

  return (
    <div className={styles.shell}>
      <div className={`${styles.orb} ${styles.orbLeft}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orbRight}`} aria-hidden="true" />

      <div className={styles.surface}>
        <header className={styles.header}>
          <Link className={styles.brand} to="/">
            <span className={styles.brandMark}>Q</span>
            <span className={styles.brandText}>
              <strong>Quiz Game</strong>
              <small>Sign in</small>
            </span>
          </Link>
          <nav className={styles.nav}>
            <Link className={styles.navLink} to="/">Home</Link>
            <Link className={styles.navLink} to="/register">Register</Link>
            <Link className={styles.navLink} to="/admin/login">Admin Login</Link>
          </nav>
        </header>

        <main className={styles.main}>
          <section className={styles.heroCard}>
            <p className={styles.eyebrow}>Player access</p>
            <h1 className={styles.heroTitle}>Log in to continue</h1>
            <p className={styles.heroCopy}>
              Sign in with your player account to start a quiz.
              Your session is restored automatically on refresh through the /me endpoint.
            </p>
          </section>

          <article className={styles.formCard}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <label className={styles.field}>
                <span>Email</span>
                <input
                  type="email"
                  placeholder="player@example.com"
                  autoComplete="email"
                  {...register('email')}
                />
                {errors.email && (
                  <small className={styles.fieldError}>{errors.email.message}</small>
                )}
              </label>

              <label className={styles.field}>
                <span>Password</span>
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  autoComplete="current-password"
                  {...register('password')}
                />
                {errors.password && (
                  <small className={styles.fieldError}>{errors.password.message}</small>
                )}
              </label>

              {serverError && (
                <>
                  <p className={styles.alertError}>{serverError}</p>
                  {serverError.toLowerCase().includes('admin') && (
                    <p className={styles.helperCopy}>
                      Are you an admin? <Link to="/admin/login">Sign in here</Link>.
                    </p>
                  )}
                </>
              )}

              <button
                className={styles.primaryButton}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing in...' : 'Log in'}
              </button>
            </form>

            <p className={styles.helperCopy}>
              Need an account? <Link to="/register">Create one here</Link>.
            </p>
          </article>
        </main>
      </div>
    </div>
  )
}

export default LoginPage
