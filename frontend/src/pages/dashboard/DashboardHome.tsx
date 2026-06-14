import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { openTaskModal } from '../../store/slices/uiSlice'
import { toggleTaskDone } from '../../store/slices/tasksSlice'
import StatCard from '../../components/common/StatCard'
import { formatDate, priorityLabel } from '../../utils/helpers'

const WEEK = [
  { day:'Mon', val:60,  color:'var(--primary)', op:0.5 },
  { day:'Tue', val:80,  color:'var(--primary)', op:1 },
  { day:'Wed', val:55,  color:'var(--primary)', op:0.5 },
  { day:'Thu', val:90,  color:'var(--accent)',  op:1 },
  { day:'Fri', val:70,  color:'var(--primary)', op:1 },
  { day:'Sat', val:40,  color:'var(--primary)', op:0.4 },
  { day:'Sun', val:20,  color:'var(--primary)', op:0.3 },
]

const TIMELINE = [
  { icon:'✓', color:'var(--success)', title:'Auth Module completed',        time:'2 hours ago' },
  { icon:'●', color:'var(--primary)', title:'Q4 Report started',            time:'4 hours ago' },
  { icon:'!', color:'var(--warning)', title:'Deadline: User Testing tomorrow', time:'Yesterday' },
  { icon:'+', color:'var(--accent)',  title:'Design System task created',   time:'2 days ago' },
]

export default function DashboardHome() {
  const dispatch = useAppDispatch()
  const { items: tasks } = useAppSelector(s => s.tasks)
  const { user } = useAppSelector(s => s.auth)

  const total     = tasks.length
  const completed = tasks.filter(t=>t.status==='completed').length
  const progress  = tasks.filter(t=>t.status==='in-progress').length
  const overdue   = tasks.filter(t=>t.status!=='completed' && new Date(t.dueDate) < new Date('2025-06-13')).length
  const upcoming  = tasks.filter(t=>t.status!=='completed').slice(0,6)

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold" style={{ color:'var(--text)' }}>
          Good morning, {user?.name?.split(' ')[0] || 'John'} 👋
        </h2>
        <p className="text-sm mt-1" style={{ color:'var(--text2)' }}>
          You have {overdue} overdue task{overdue!==1?'s':''}. Let's get them done today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Tasks"  value={total}     icon="📋" badge="+8%"  badgeColor="var(--primary)" delay={0} />
        <StatCard label="Completed"    value={completed} icon="✅" badge="+12%" badgeColor="var(--success)" delay={0.05} />
        <StatCard label="In Progress"  value={progress}  icon="⏳" badge="-3%"  badgeColor="var(--warning)" delay={0.1} />
        <StatCard label="Overdue"      value={overdue}   icon="🚨" badge={`+${overdue}`} badgeColor="var(--danger)" delay={0.15} />
      </div>

      {/* Weekly progress + productivity ring */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-5 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color:'var(--text)' }}>Weekly Progress</h3>
            <span className="text-xs" style={{ color:'var(--text3)' }}>This week vs last week</span>
          </div>
          <div className="flex items-end gap-2" style={{ height:140 }}>
            {WEEK.map(d=>(
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                <motion.div
                  initial={{ height:0 }} animate={{ height:`${d.val}%` }} transition={{ duration:0.6, ease:'easeOut' }}
                  className="w-full rounded-t-md cursor-pointer" style={{ background:d.color, opacity:d.op }}
                />
                <span className="text-xs" style={{ color:'var(--text3)' }}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-4" style={{ color:'var(--text)' }}>Productivity Score</h3>
          <div className="relative w-28 h-28 mx-auto mb-4">
            <svg width="112" height="112" viewBox="0 0 120 120" style={{ transform:'rotate(-90deg)' }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="10" />
              <motion.circle
                cx="60" cy="60" r="50" fill="none" stroke="var(--primary)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray="314"
                initial={{ strokeDashoffset: 314 }}
                animate={{ strokeDashoffset: 75 }}
                transition={{ duration:1, ease:'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold" style={{ color:'var(--text)' }}>76%</span>
              <span className="text-xs" style={{ color:'var(--text3)' }}>This week</span>
            </div>
          </div>
          <div className="space-y-2">
            {[{l:'Completion rate', v:'66%', c:'var(--success)'},{l:'On-time delivery', v:'78%', c:'var(--primary)'},{l:'Focus hours', v:'24h', c:'var(--accent)'}].map(s=>(
              <div key={s.l} className="flex justify-between text-xs">
                <span style={{ color:'var(--text2)' }}>{s.l}</span>
                <span className="font-semibold" style={{ color:s.c }}>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks + timeline */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-5 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color:'var(--text)' }}>Upcoming Tasks</h3>
            <button onClick={() => dispatch(openTaskModal(null))} className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1">
              <Plus size={13} /> New Task
            </button>
          </div>
          <div className="space-y-2">
            {upcoming.map(t => (
              <div key={t._id}
                onClick={() => dispatch(toggleTaskDone(t._id))}
                className="flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer transition-all"
                style={{ background:'var(--bg3)', border:'1px solid transparent' }}
                onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.background='var(--card2)' }}
                onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='transparent'; (e.currentTarget as HTMLElement).style.background='var(--bg3)' }}
              >
                <div className="w-4.5 h-4.5 rounded-full border-2 flex-shrink-0" style={{ width:18, height:18, borderColor:'var(--border2)' }} />
                <span className="flex-1 text-sm" style={{ color:'var(--text)' }}>{t.title}</span>
                <span className={`priority-${t.priority === 'medium' ? 'med' : t.priority === 'critical' ? 'crit' : t.priority}`}>{priorityLabel(t.priority)}</span>
                <span className="text-xs" style={{ color:'var(--text3)' }}>{t.dueDate ? formatDate(t.dueDate) : ''}</span>
              </div>
            ))}
            {upcoming.length === 0 && (
              <div className="text-center py-8 text-sm" style={{ color:'var(--text3)' }}>🎉 All caught up! No pending tasks.</div>
            )}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-4" style={{ color:'var(--text)' }}>Activity Timeline</h3>
          <div className="space-y-0">
            {TIMELINE.map((t,i)=>(
              <div key={i} className="flex gap-3 pb-3.5 relative">
                {i < TIMELINE.length-1 && (
                  <div className="absolute left-[11px] top-[22px] bottom-0 w-px" style={{ background:'var(--border)' }} />
                )}
                <div className="w-5.5 h-5.5 rounded-full flex items-center justify-center text-xs flex-shrink-0 z-10"
                  style={{ width:22, height:22, background:`${t.color}22`, color:t.color }}>{t.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm" style={{ color:'var(--text)' }}>{t.title}</p>
                  <p className="text-xs" style={{ color:'var(--text3)' }}>{t.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
