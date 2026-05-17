import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import styles from './RegisterPage.module.css'
import { useAuth } from '../../context/useAuth'

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters')
      .max(30, 'Username must be 30 characters or fewer'),
    email: z.email('Enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

function RegisterPage() {
  const navigate = useNavigate()
  const { register: registerUser } = useAuth()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values) {
    setServerError('')
    try {
      await registerUser({
        username: values.username,
        email: values.email,
        password: values.password,
      })
      navigate('/user', { replace: true })
    } catch (error) {
      setServerError(error.message || 'Unable to create your account')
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
              <small>Create account</small>
            </span>
          </Link>
          <nav className={styles.nav}>
            <Link className={styles.navLink} to="/">Home</Link>
            <Link className={styles.navLink} to="/login">Log in</Link>
            <Link className={styles.navLink} to="/admin/login">Admin Login</Link>
          </nav>
        </header>

        <main className={styles.main}>
          <section className={styles.heroCard}>
            <p className={styles.eyebrow}>New player</p>
            <h1 className={styles.heroTitle}>Register a player account</h1>
            <p className={styles.heroCopy}>
              Registration creates your user in MongoDB, hashes your password, and signs
              you straight into a persistent session.
            </p>
          </section>

          <article className={styles.formCard}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <label className={styles.field}>
                <span>Username</span>
                <input
                  type="text"
                  placeholder="quizmaster42"
                  autoComplete="username"
                  {...register('username')}
                />
                {errors.username && (
                  <small className={styles.fieldError}>{errors.username.message}</small>
                )}
              </label>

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
                  placeholder="Choose a strong password"
                  autoComplete="new-password"
                  {...register('password')}
                />
                {errors.password && (
                  <small className={styles.fieldError}>{errors.password.message}</small>
                )}
              </label>

              <label className={styles.field}>
                <span>Confirm password</span>
                <input
                  type="password"
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  {...register('confirmPassword')}
                />
                {errors.confirmPassword && (
                  <small className={styles.fieldError}>
                    {errors.confirmPassword.message}
                  </small>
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
                {isSubmitting ? 'Creating account...' : 'Register'}
              </button>
            </form>

            <p className={styles.helperCopy}>
              Already registered? <Link to="/login">Log in instead</Link>.
            </p>
          </article>
        </main>
      </div>
    </div>
  )
}

export default RegisterPage
