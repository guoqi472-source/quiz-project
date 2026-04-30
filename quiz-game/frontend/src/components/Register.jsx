import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AppShell from './AppShell'
import { useAuth } from '../context/useAuth'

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

export default function Register() {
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

      navigate('/play', { replace: true })
    } catch (error) {
      setServerError(error.message || 'Unable to create your account')
    }
  }

  return (
    <AppShell
      eyebrow="New account"
      title="Register a player account"
      description="Registration creates the user in MongoDB, hashes the password on save, and signs you straight into a persistent session."
    >
      <section className="content-grid single-column">
        <article className="panel-card form-card">
          <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            <label className="field">
              <span>Username</span>
              <input
                type="text"
                placeholder="quizmaster42"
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
                placeholder="Choose a strong password"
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
                placeholder="Repeat your password"
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <small className="field-error">
                  {errors.confirmPassword.message}
                </small>
              )}
            </label>

            {serverError && <p className="alert error">{serverError}</p>}

            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Register'}
            </button>
          </form>

          <p className="helper-copy">
            Already registered? <Link to="/login">Log in instead</Link>.
          </p>
        </article>
      </section>
    </AppShell>
  )
}
