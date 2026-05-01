import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import AppShell from './AppShell'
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
    <AppShell
      eyebrow="Admin console"
      title="Create another admin"
      description="Only an authenticated admin can promote a new admin. The current admin session stays signed in; the new admin can log in via the admin login page."
    >
      <section className="content-grid single-column">
        <article className="panel-card form-card">
          <p className="helper-copy">
            You are signed in as <strong>{user?.username}</strong>.
          </p>

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            <label className="field">
              <span>Username</span>
              <input
                type="text"
                placeholder="newadmin"
                {...register('username')}
              />
              {errors.username && (
                <small className="field-error">{errors.username.message}</small>
              )}
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                placeholder="newadmin@quizgame.local"
                {...register('email')}
              />
              {errors.email && (
                <small className="field-error">{errors.email.message}</small>
              )}
            </label>

            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="At least 8 characters"
                {...register('password')}
              />
              {errors.password && (
                <small className="field-error">{errors.password.message}</small>
              )}
            </label>

            <label className="field">
              <span>Confirm password</span>
              <input
                type="password"
                placeholder="Repeat the password"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <small className="field-error">
                  {errors.confirmPassword.message}
                </small>
              )}
            </label>

            {serverError && <p className="alert error">{serverError}</p>}
            {createdAdmin && (
              <p className="alert success">
                Admin <strong>{createdAdmin.username}</strong> ({createdAdmin.email}) created successfully.
              </p>
            )}

            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating admin...' : 'Create admin account'}
            </button>
          </form>

          <p className="helper-copy">
            <Link to="/admin">Back to admin dashboard</Link>
          </p>
        </article>
      </section>
    </AppShell>
  )
}
