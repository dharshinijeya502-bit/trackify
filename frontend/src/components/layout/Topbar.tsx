import { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Search, Bell, Timer, Focus, User, LogOut, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import {
  toggleSidebar, toggleNotif, toggleProfile, closeAllPanels,
  toggleFocusMode, togglePomodoro, setSearchQuery, openTaskModal,
} from '../../store/slices/uiSlice'
import { markAllRead } from '../../store/slices/notifSlice'
import { logout } from '../../store/slices/authSlice'
import { getInitials } from '../../utils/helpers'

export default function Topbar() {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const { notifOpen, profileOpen, searchQuery, sidebarOpen } = useAppSelector(s => s.ui)
  const { items: notifs } = useAppSelector(s => s.notif)
  const { user }          = useAppSelector(s => s.auth)
  const { items: tasks }  = useAppSelector(s => s.tasks)
  const ref = useRef<HTMLDivElement>(null)

  const unread = notifs.filter(n => !n.read).length

  const searchResults = searchQuery.length > 1
    ? tasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase())).slice(0,5)
    : []

  // Close panels on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) dispatch(closeAllPanels())
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [dispatch])

  return (
    <header
      className="flex items-center gap-3 px-5 h-[60px] sticky top-0 z-30"
      style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)' }}
      ref={ref}
    >
      {/* Hamburger */}
      {!sidebarOpen && (
        <button onClick={() => dispatch(toggleSidebar())} className="icon-btn">
          <Menu size={18} />
        </button>
      )}

      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'var(--text3)' }} />
        <input
          value={searchQuery}
          onChange={e => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search tasks…"
          className="w-full rounded-lg pl-9 pr-3 py-2 text-sm outline-none transition-all"
          style={{ background:'var(--bg3)', border:'1px solid var(--border)', color:'var(--text)' }}
        />
        <AnimatePresence>
          {searchResults.length > 0 && (
            <motion.div
              initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
              className="absolute top-full left-0 right-0 mt-1 rounded-xl border overflow-hidden z-50"
              style={{ background:'var(--bg2)', border:'1px solid var(--border)', boxShadow:'0 8px 24px rgba(0,0,0,0.3)' }}
            >
              {searchResults.map(t => (
                <div key={t._id}
                  onClick={() => { dispatch(setSearchQuery('')); dispatch(openTaskModal(t._id)) }}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm cursor-pointer transition-colors"
                  style={{ color:'var(--text2)' }}
                  onMouseEnter={e=>(e.currentTarget.style.background='var(--card2)')}
                  onMouseLeave={e=>(e.currentTarget.style.background='')}
                >
                  📋 {t.title}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* Pomodoro */}
        <button onClick={() => dispatch(togglePomodoro())}
          className="icon-btn" title="Pomodoro Timer">
          <Timer size={18} />
        </button>

        {/* Focus */}
        <button onClick={() => dispatch(toggleFocusMode())}
          className="icon-btn" title="Focus Mode">
          <Focus size={18} />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => dispatch(toggleNotif())} className="icon-btn relative">
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background:'var(--danger)', border:'2px solid var(--bg2)' }} />
            )}
          </button>
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity:0, y:-8, scale:0.95 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:-8, scale:0.95 }}
                className="absolute right-0 top-10 w-80 rounded-xl border z-50 overflow-hidden"
                style={{ background:'var(--bg2)', border:'1px solid var(--border)', boxShadow:'0 12px 40px rgba(0,0,0,0.4)' }}
              >
                <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom:'1px solid var(--border)' }}>
                  <span className="font-semibold text-sm" style={{ color:'var(--text)' }}>Notifications</span>
                  <button onClick={() => dispatch(markAllRead())} className="text-xs" style={{ color:'var(--primary)' }}>Mark all read</button>
                </div>
                {notifs.map(n => (
                  <div key={n.id}
                    className="flex gap-3 px-4 py-3 cursor-pointer transition-colors"
                    style={{ borderBottom:'1px solid var(--border)', background: n.read ? '' : 'rgba(99,102,241,0.04)' }}
                    onMouseEnter={e=>(e.currentTarget.style.background='var(--card2)')}
                    onMouseLeave={e=>(e.currentTarget.style.background= n.read ? '' : 'rgba(99,102,241,0.04)')}
                  >
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0"
                      style={{ background: n.type==='deadline' ? 'rgba(239,68,68,0.1)' : n.type==='mention' ? 'rgba(99,102,241,0.1)' : 'rgba(16,185,129,0.1)' }}>
                      {n.type==='deadline'?'🔴':n.type==='mention'?'💬':n.type==='completed'?'✅':'📋'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium" style={{ color:'var(--text)' }}>{n.title}</p>
                      <p className="text-xs mt-0.5" style={{ color:'var(--text3)' }}>{n.time}</p>
                    </div>
                    {!n.read && <div className="w-2 h-2 rounded-full mt-1 flex-shrink-0" style={{ background:'var(--primary)' }} />}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <div
            onClick={() => dispatch(toggleProfile())}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer"
            style={{ background:'linear-gradient(135deg,var(--primary),var(--accent))' }}
          >
            {user ? getInitials(user.name) : 'JD'}
          </div>
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity:0, y:-8, scale:0.95 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:-8, scale:0.95 }}
                className="absolute right-0 top-10 w-48 rounded-xl border z-50 overflow-hidden"
                style={{ background:'var(--bg2)', border:'1px solid var(--border)', boxShadow:'0 12px 40px rgba(0,0,0,0.4)' }}
              >
                <div className="px-4 py-3" style={{ borderBottom:'1px solid var(--border)' }}>
                  <p className="text-sm font-semibold" style={{ color:'var(--text)' }}>{user?.name || 'John Doe'}</p>
                  <p className="text-xs" style={{ color:'var(--text3)' }}>{user?.email || 'john@trackify.app'}</p>
                </div>
                {[
                  { icon:User,     label:'Profile',  action:()=>{ dispatch(closeAllPanels()); navigate('/dashboard/settings') }},
                  { icon:Settings, label:'Settings', action:()=>{ dispatch(closeAllPanels()); navigate('/dashboard/settings') }},
                  { icon:LogOut,   label:'Sign out',  action:()=>{ dispatch(logout()); navigate('/login') }, danger:true },
                ].map(({ icon:Icon, label, action, danger }) => (
                  <button key={label} onClick={action}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-colors"
                    style={{ color: danger ? 'var(--danger)' : 'var(--text2)' }}
                    onMouseEnter={e=>(e.currentTarget.style.background='var(--card2)')}
                    onMouseLeave={e=>(e.currentTarget.style.background='')}
                  >
                    <Icon size={14} />{label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
