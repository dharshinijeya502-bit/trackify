import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, CheckSquare, Trello, Calendar,
  BarChart2, HelpCircle, Settings, LogOut, ChevronLeft,
} from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { logout } from '../../store/slices/authSlice'
import { toggleSidebar } from '../../store/slices/uiSlice'
import { getInitials, roleEmoji } from '../../utils/helpers'
import ThemeSwitcher from '../common/ThemeSwitcher'

const NAV = [
  { to:'/dashboard',           icon:LayoutDashboard, label:'Dashboard', end:true },
  { to:'/dashboard/tasks',     icon:CheckSquare,     label:'My Tasks',  badge:12 },
  { to:'/dashboard/kanban',    icon:Trello,          label:'Kanban' },
  { to:'/dashboard/calendar',  icon:Calendar,        label:'Calendar' },
  { to:'/dashboard/analytics', icon:BarChart2,       label:'Analytics' },
  { to:'/dashboard/uses',      icon:HelpCircle,      label:'Uses' },
  { to:'/dashboard/settings',  icon:Settings,        label:'Settings' },
]

export default function Sidebar() {
  const { sidebarOpen } = useAppSelector(s => s.ui)
  const { user }        = useAppSelector(s => s.auth)
  const dispatch        = useAppDispatch()
  const navigate        = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          initial={{ x: -240, opacity: 0 }}
          animate={{ x: 0,    opacity: 1 }}
          exit={{    x: -240, opacity: 0 }}
          transition={{ type:'spring', stiffness:300, damping:30 }}
          className="fixed top-0 left-0 h-screen z-40 flex flex-col"
          style={{ width:240, background:'var(--bg2)', borderRight:'1px solid var(--border)' }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2.5 px-5 py-4" style={{ borderBottom:'1px solid var(--border)' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
              style={{ background:'var(--primary)' }}>⚡</div>
            <span className="font-bold text-base" style={{ color:'var(--text)' }}>
              Track<span style={{ color:'var(--primary)' }}>ify</span>
            </span>
            <button
              onClick={() => dispatch(toggleSidebar())}
              className="ml-auto p-1 rounded-lg transition-colors"
              style={{ color:'var(--text3)' }}
            >
              <ChevronLeft size={16} />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 py-3 px-3 overflow-y-auto">
            <p className="text-xs font-semibold uppercase tracking-wider px-2 py-2" style={{ color:'var(--text3)' }}>Main</p>
            {NAV.map(({ to, icon: Icon, label, badge, end }) => (
              <NavLink
                key={to} to={to} end={end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} className="flex-shrink-0" />
                <span className="flex-1">{label}</span>
                {badge && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full text-white font-semibold"
                    style={{ background:'var(--primary)', fontSize:10 }}>{badge}</span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-3" style={{ borderTop:'1px solid var(--border)' }}>
            <ThemeSwitcher compact />
            <div className="flex items-center gap-2.5 mt-3 p-2 rounded-lg" style={{ background:'var(--card2)' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ background:'linear-gradient(135deg,var(--primary),var(--accent))' }}>
                {user ? getInitials(user.name) : 'JD'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color:'var(--text)' }}>{user?.name || 'John Doe'}</p>
                <p className="text-xs truncate" style={{ color:'var(--text3)' }}>
                  {roleEmoji(user?.role || 'Employee')} {user?.role || 'Employee'}
                </p>
              </div>
              <button onClick={handleLogout} className="p-1 rounded transition-colors" style={{ color:'var(--text3)' }}>
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
