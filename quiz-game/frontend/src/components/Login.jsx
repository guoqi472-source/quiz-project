import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AppShell from './AppShell'
import { useAuth } from '../context/useAuth'

const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default function Login() {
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
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(values) {
    setServerError('')

    try {
      const user = await login(values)
      const fallbackPath = user.role === 'admin' ? '/admin' : '/play'
      const destination = location.state?.from || fallbackPath

      navigate(destination, { replace: true })
    } catch (error) {
      setServerError(error.message || 'Unable to sign you in')
    }
  }

  return (
    <AppShell
      eyebrow="Player access"
      title="Log in to continue"
      description="This page uses the real JWT flow from the backend and restores the session through the /me endpoint on refresh."
    >
      <section className="content-grid single-column">
        <article className="panel-card form-card">
          <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                placeholder="player@example.com"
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

            {serverError && (
              <>
                <p className="alert error">{serverError}</p>
                {serverError.toLowerCase().includes('admin') && (
                  <p className="helper-copy">
                    Are you an admin? <Link to="/admin/login">Sign in here</Link>.
                  </p>
                )}
              </>
            )}

            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Log in'}
            </button>
          </form>

          <p className="helper-copy">
            Need an account? <Link to="/register">Create one here</Link>.
          </p>
        </article>
      </section>
    </AppShell>
  )
}
