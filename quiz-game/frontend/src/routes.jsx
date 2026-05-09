// src/app/routes.js
import { createBrowserRouter } from 'react-router-dom'
import AdminLogin from './components/AdminLogin'
import AdminRegister from './components/AdminRegister'
//import AppShell from './components/AppShell'
import LoginPage from './pages/LoginPage/LoginPage'
import RegisterPage from './pages/RegisterPage/RegisterPage'

import ProtectedRoute from './components/ProtectedRoute'
import PublicOnlyRoute from './components/PublicOnlyRoute'

import AdminPage from './pages/AdminPage/AdminPage'
import HomePage from './pages/HomePage/HomePage'
import UserPage from './pages/UserPage/UserPage'
import NotFound from './pages/NotFound/NotFound'
import LeaderboardPage from './pages/LeaderboardPage/LeaderboardPage'
import AttemptsPage from './pages/AttemptsPage/AttemptsPage'

import AuthPage from './pages/AuthPage/AuthPage'

export const router = createBrowserRouter([
  {
    path: '/auth-page',
    element: <AuthPage />,
  },
  {
    path: '/leaderboard',
    element: <LeaderboardPage />,
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/register',
        element: <RegisterPage />,
      },
      {
        path: '/admin/login',
        element: <AdminLogin />,
      },
    ],
  },
  {
    element: <ProtectedRoute requireRole="user" />,
    children: [
      {
        path: '/user',
        element: <UserPage />
      },
      {
        path: '/attempts',
        element: <AttemptsPage />
      }
    ],
  },
  {
    element: <ProtectedRoute requireRole="admin" />,
    children: [
      {
        path: '/admin',
        element: <AdminPage />,
      },
      {
        path: '/admin/register',
        element: <AdminRegister />,
      },
    ],
  },
  {
    path: '*',
    element: (
        <NotFound />
    ),
  },
])
