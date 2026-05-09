import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import styles from './AdminRegister.module.css'
import { useAuth } from '../context/useAuth'

const adminRegisterSchema = z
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

export default function AdminRegister() {
  const { adminRegister, user } = useAuth()
  const [serverError, setServerError] = useState('')
  const [createdAdmin, setCreatedAdmin] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminRegisterSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values) {
    setServerError('')
    setCreatedAdmin(null)
    try {
      const created = await adminRegister({
        username: values.username,
        email: values.email,
        password: values.password,
      })
      setCreatedAdmin(created)
      reset()
    } catch (error) {
      setServerError(error.message || 'Unable to create the admin account')
    }
  }

  return (
    <div className={styles.shell}>
      <div className={`${styles.orb} ${styles.orbLeft}`} aria-hidden="true" />
      <div className={`${styles.orb} ${styles.orbRight}`} aria-hidden="true" />

      <div className={styles.surface}>
        <header className={styles.header}>
          <Link className={styles.brand} to="/admin">
            <span className={styles.brandMark}>Q</span>
            <span className={styles.brandText}>
              <strong>Quiz Game</strong>
              <small>Admin console</small>
            </span>
          </Link>
          <nav className={styles.nav}>
            <Link className={styles.navLink} to="/admin">Dashboard</Link>
          </nav>
        </header>

        <main className={styles.main}>
          <section className={styles.heroCard}>
            <p className={styles.eyebrow}>Admin tools</p>
            <h1 className={styles.heroTitle}>Create another admin</h1>
            <p className={styles.heroCopy}>
              Only an authenticated admin can promote a new admin. Your current admin
              session stays signed in; the new admin can log in via the admin login page.
            </p>
          </section>

          <article className={styles.formCard}>
            <p className={styles.helperCopy}>
              You are signed in as <strong>{user?.username}</strong>.
            </p>

            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <label className={styles.field}>
                <span>Username</span>
                <input
                  type="text"
                  placeholder="newadmin"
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
                  placeholder="newadmin@quizgame.local"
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
                  placeholder="Repeat the password"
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
              {serverError.toLowerCase().includes('disabled') && (
                <p className={styles.helperCopy}>
                  Use the seed script (<code>npm run seed:admin</code>) on the
                  backend to bootstrap an admin in this environment.
                </p>
              )}
              {createdAdmin && (
                <p className={styles.alertSuccess}>
                  Admin <strong>{createdAdmin.username}</strong> ({createdAdmin.email}) created successfully.
                </p>
              )}

              <button
                className={styles.primaryButton}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating admin...' : 'Create admin account'}
              </button>
            </form>

            <p className={styles.helperCopy}>
              <Link to="/admin">Back to admin dashboard</Link>
            </p>
          </article>
        </main>
      </div>
    </div>
  )
}
