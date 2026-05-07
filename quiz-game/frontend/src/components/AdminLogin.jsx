import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import styles from './AdminLogin.module.css'
import { useAuth } from '../context/useAuth'

const adminLoginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const { adminLogin } = useAuth()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { email: '', password: '' },
  })

  async function onSubmit(values) {
    setServerError('')
    try {
      await adminLogin(values)
      const destination = location.state?.from || '/admin'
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
              <small>Admin console</small>
            </span>
          </Link>
          <nav className={styles.nav}>
            <Link className={styles.navLink} to="/">Home</Link>
            <Link className={styles.navLink} to="/login">Player login</Link>
          </nav>
        </header>

        <main className={styles.main}>
          <section className={styles.heroCard}>
            <p className={styles.eyebrow}>Admin access</p>
            <h1 className={styles.heroTitle}>Sign in to manage the quiz</h1>
            <p className={styles.heroCopy}>
              This page only accepts admin credentials. Player accounts are rejected here
              and should use the player login instead.
            </p>
          </section>

          <article className={styles.formCard}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <label className={styles.field}>
                <span>Admin email</span>
                <input
                  type="email"
                  placeholder="admin@quizgame.local"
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
                <p className={styles.alertError}>{serverError}</p>
              )}

              <button
                className={styles.primaryButton}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing in...' : 'Log in as admin'}
              </button>
            </form>

            <p className={styles.helperCopy}>
              Not an admin? <Link to="/login">Player login is here</Link>.
            </p>
          </article>
        </main>
      </div>
    </div>
  )
}
