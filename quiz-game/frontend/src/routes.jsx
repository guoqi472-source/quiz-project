// src/app/routes.js
import { createBrowserRouter } from 'react-router-dom'
import AdminLogin from './components/AdminLogin'
import AdminRegister from './components/AdminRegister'
import AppShell from './components/AppShell'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import PublicOnlyRoute from './components/PublicOnlyRoute'
import Quiz from './components/Quiz'
import Register from './components/Register'
import Admin from './pages/Admin/Admin'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
      {
        path: '/admin/login',
        element: <AdminLogin />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/play',
        element: <Quiz />,
      },
    ],
  },
  {
    element: <ProtectedRoute requireRole="admin" />,
    children: [
      {
        path: '/admin',
        element: <Admin />,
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
      <AppShell
        eyebrow="Lost route"
        title="That page does not exist"
        description="The address you entered does not map to a route in the current app."
      >
        <NotFound />
      </AppShell>
    ),
  },
])
