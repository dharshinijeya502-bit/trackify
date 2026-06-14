import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { openTaskModal } from '../../store/slices/uiSlice'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAY_LABELS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

const PRIORITY_COLOR: Record<string,string> = {
  low:'var(--success)', medium:'var(--warning)', high:'var(--primary)', critical:'var(--danger)'
}

export default function CalendarPage() {
  const dispatch = useAppDispatch()
  const { items: tasks } = useAppSelector(s => s.tasks)
  const [view, setView] = useState<'month'|'week'|'day'>('month')
  const [cursor, setCursor] = useState(new Date(2025, 5, 1)) // June 2025

  const year  = cursor.getFullYear()
  const month = cursor.getMonth()
  const today = new Date(2025, 5, 13)

  const firstDay     = new Date(year, month, 1).getDay()
  const daysInMonth  = new Date(year, month+1, 0).getDate()
  const prevMonthDays= new Date(year, month, 0).getDate()

  const cells: { day:number; current:boolean }[] = []
  for (let i=firstDay-1; i>=0; i--) cells.push({ day: prevMonthDays-i, current:false })
  for (let d=1; d<=daysInMonth; d++) cells.push({ day:d, current:true })
  while (cells.length % 7 !== 0) cells.push({ day: cells.length - (firstDay+daysInMonth) + 1, current:false })

  const tasksForDay = (day: number) => tasks.filter(t => {
    if (!t.dueDate) return false
    const d = new Date(t.dueDate)
    return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year
  })

  const navigate = (delta: number) => setCursor(new Date(year, month+delta, 1))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold" style={{ color:'var(--text)' }}>Calendar</h2>
          <p className="text-sm mt-1" style={{ color:'var(--text2)' }}>Schedule and track your deadlines</p>
        </div>
        <div className="flex gap-2">
          <div className="flex rounded-lg p-0.5 gap-0.5" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
            {(['month','week','day'] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className="text-xs px-3 py-1.5 rounded-md capitalize transition-all"
                style={{ background: view===v ? 'var(--primary)' : 'transparent', color: view===v ? '#fff' : 'var(--text2)' }}>
                {v}
              </button>
            ))}
          </div>
          <button onClick={() => dispatch(openTaskModal(null))} className="btn-primary flex items-center gap-1.5 text-sm">
            <Plus size={15} /> Event
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom:'1px solid var(--border)' }}>
          <h3 className="font-semibold text-base" style={{ color:'var(--text)' }}>{MONTHS[month]} {year}</h3>
          <div className="flex gap-2">
            <button onClick={() => navigate(-1)} className="icon-btn"><ChevronLeft size={16} /></button>
            <button onClick={() => navigate(1)}  className="icon-btn"><ChevronRight size={16} /></button>
          </div>
        </div>

        <div className="grid grid-cols-7">
          {DAY_LABELS.map(d => (
            <div key={d} className="text-center text-xs font-semibold py-2.5" style={{ color:'var(--text3)', borderBottom:'1px solid var(--border)' }}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {cells.map((c, i) => {
            const dayTasks = c.current ? tasksForDay(c.day) : []
            const isToday  = c.current && c.day===today.getDate() && month===today.getMonth() && year===today.getFullYear()
            return (
              <div key={i}
                onClick={() => dispatch(openTaskModal(null))}
                className="p-1.5 cursor-pointer transition-colors"
                style={{
                  minHeight:88,
                  borderRight: (i+1)%7===0 ? 'none' : '1px solid var(--border)',
                  borderBottom:'1px solid var(--border)',
                }}
                onMouseEnter={e=>(e.currentTarget.style.background='var(--card2)')}
                onMouseLeave={e=>(e.currentTarget.style.background='')}
              >
                <div className="text-xs font-medium mb-1 flex items-center justify-center"
                  style={
                    isToday
                      ? { width:22, height:22, background:'var(--primary)', color:'#fff', borderRadius:'50%', fontWeight:700 }
                      : { color: c.current ? 'var(--text2)' : 'var(--text3)', opacity: c.current ? 1 : 0.4, justifyContent:'flex-start' }
                  }
                >
                  {c.day}
                </div>
                {dayTasks.slice(0,2).map(t => (
                  <div key={t._id} className="text-xs px-1.5 py-0.5 rounded mb-1 truncate"
                    style={{ background:`${PRIORITY_COLOR[t.priority]}22`, color:PRIORITY_COLOR[t.priority] }}>
                    {t.title}
                  </div>
                ))}
                {dayTasks.length > 2 && (
                  <div className="text-xs" style={{ color:'var(--text3)' }}>+{dayTasks.length-2} more</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
