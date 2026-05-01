import { useEffect, useReducer } from 'react'
import { AuthContext } from './auth-context'
import { apiRequest } from '../lib/api'
const STORAGE_KEY = 'quiz-game-auth'

const initialState = {
  status: 'loading',
  token: null,
  user: null,
}

function authReducer(state, action) {
  switch (action.type) {
    case 'AUTH_SUCCESS':
      return {
        status: 'authenticated',
        token: action.payload.token,
        user: action.payload.user,
      }
    case 'AUTH_CLEARED':
      return {
        status: 'unauthenticated',
        token: null,
        user: null,
      }
    default:
      return state
  }
}

function readStoredSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function persistSession(session) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

function clearStoredSession() {
  localStorage.removeItem(STORAGE_KEY)
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    let active = true

    async function restoreSession() {
      const storedSession = readStoredSession()

      if (!storedSession?.token) {
        if (active) {
          dispatch({ type: 'AUTH_CLEARED' })
        }
        return
      }

      try {
        const data = await apiRequest('/auth/me', {
          token: storedSession.token,
        })

        if (!active) return

        persistSession({
          token: storedSession.token,
          user: data.user,
        })

        dispatch({
          type: 'AUTH_SUCCESS',
          payload: {
            token: storedSession.token,
            user: data.user,
          },
        })
      } catch {
        clearStoredSession()

        if (active) {
          dispatch({ type: 'AUTH_CLEARED' })
        }
      }
    }

    restoreSession()

    return () => {
      active = false
    }
  }, [])

  async function authenticate(path, payload) {
    const data = await apiRequest(path, {
      method: 'POST',
      body: payload,
    })

    const session = {
      token: data.token,
      user: data.user,
    }

    persistSession(session)
    dispatch({ type: 'AUTH_SUCCESS', payload: session })

    return data.user
  }

  async function adminRegister(payload) {
    const data = await apiRequest('/auth/admin/register', {
      method: 'POST',
      body: payload,
      token: state.token,
    })

    return data.user
  }

  function logout() {
    clearStoredSession()
    dispatch({ type: 'AUTH_CLEARED' })
  }

  const value = {
    ...state,
    isLoading: state.status === 'loading',
    isAuthenticated: state.status === 'authenticated',
    isAdmin: state.user?.role === 'admin',
    login: (credentials) => authenticate('/auth/login', credentials),
    register: (payload) => authenticate('/auth/register', payload),
    adminLogin: (credentials) => authenticate('/auth/admin/login', credentials),
    adminRegister,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
