import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AppShell from './AppShell'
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
    defaultValues: {
      email: '',
      password: '',
    },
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
    <AppShell
      eyebrow="Admin console"
      title="Sign in to manage the quiz"
      description="This page only accepts admin credentials. Player accounts are rejected here and should use the player login instead."
    >
      <section className="content-grid single-column">
        <article className="panel-card form-card">
          <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            <label className="field">
              <span>Admin email</span>
              <input
                type="email"
                placeholder="admin@quizgame.local"
                autoComplete="email"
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
                autoComplete="current-password"
                {...register('password')}
              />
              {errors.password && (
                <small className="field-error">{errors.password.message}</small>
              )}
            </label>

            {serverError && <p className="alert error">{serverError}</p>}

            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Log in as admin'}
            </button>
          </form>

          <p className="helper-copy">
            Not an admin? <Link to="/login">Player login is here</Link>.
          </p>
        </article>
      </section>
    </AppShell>
  )
}
