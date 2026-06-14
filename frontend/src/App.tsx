import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAppSelector } from './hooks/redux'
import { Toaster } from 'react-hot-toast'

// Pages
import LandingPage     from './pages/LandingPage'
import LoginPage       from './pages/LoginPage'
import RegisterPage    from './pages/RegisterPage'
import RoleSelectPage  from './pages/RoleSelectPage'
import UsesPage        from './pages/UsesPage'
import DashboardLayout from './components/layout/DashboardLayout'
import DashboardHome   from './pages/dashboard/DashboardHome'
import TasksPage       from './pages/dashboard/TasksPage'
import KanbanPage      from './pages/dashboard/KanbanPage'
import CalendarPage    from './pages/dashboard/CalendarPage'
import AnalyticsPage   from './pages/dashboard/AnalyticsPage'
import SettingsPage    from './pages/dashboard/SettingsPage'
import UsesInDashboard from './pages/dashboard/UsesInDashboard'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAppSelector(s => s.auth)
  return token ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  const { theme } = useAppSelector(s => s.ui)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('theme-light', 'theme-eye')
    if (theme === 'light') root.classList.add('theme-light')
    if (theme === 'eye')   root.classList.add('theme-eye')
  }, [theme])

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--border)' },
          duration: 3000,
        }}
      />
      <Routes>
        {/* Public */}
        <Route path="/"          element={<LandingPage />} />
        <Route path="/login"     element={<LoginPage />} />
        <Route path="/register"  element={<RegisterPage />} />
        <Route path="/role"      element={<RoleSelectPage />} />
        <Route path="/uses"      element={<UsesPage />} />

        {/* Protected dashboard */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index          element={<DashboardHome />} />
          <Route path="tasks"   element={<TasksPage />} />
          <Route path="kanban"  element={<KanbanPage />} />
          <Route path="calendar"element={<CalendarPage />} />
          <Route path="analytics"element={<AnalyticsPage />} />
          <Route path="uses"    element={<UsesInDashboard />} />
          <Route path="settings"element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
