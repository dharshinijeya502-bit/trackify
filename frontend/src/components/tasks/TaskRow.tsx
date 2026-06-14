import { Edit2, Trash2 } from 'lucide-react'
import { useAppDispatch } from '../../hooks/redux'
import { toggleTaskDone, deleteTaskLocal, type Task } from '../../store/slices/tasksSlice'
import { openTaskModal } from '../../store/slices/uiSlice'
import { formatDate, priorityLabel, statusLabel } from '../../utils/helpers'
import toast from 'react-hot-toast'

export default function TaskRow({ task }: { task: Task }) {
  const dispatch = useAppDispatch()

  return (
    <div
      className="grid gap-3 px-4 py-3 text-sm items-center transition-colors"
      style={{
        gridTemplateColumns:'2fr 1fr 1fr 1fr 80px',
        borderBottom:'1px solid var(--border)',
      }}
      onMouseEnter={e=>(e.currentTarget.style.background='var(--card2)')}
      onMouseLeave={e=>(e.currentTarget.style.background='')}
    >
      {/* Title + check */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          onClick={() => { dispatch(toggleTaskDone(task._id)); toast.success(task.status==='completed' ? 'Reopened' : 'Completed! 🎉') }}
          className="w-4.5 h-4.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all"
          style={{
            width:18, height:18,
            borderColor: task.status==='completed' ? 'var(--success)' : 'var(--border2)',
            background:  task.status==='completed' ? 'var(--success)' : 'transparent',
          }}
        >
          {task.status==='completed' && <span style={{ color:'#fff', fontSize:10, fontWeight:700 }}>✓</span>}
        </button>
        <span className="truncate" style={{
          color:'var(--text)',
          textDecoration: task.status==='completed' ? 'line-through' : 'none',
          opacity: task.status==='completed' ? 0.5 : 1,
        }}>
          {task.title}
        </span>
        {task.tags.slice(0,2).map(t=><span key={t} className="tag hidden sm:inline">{t}</span>)}
      </div>

      <span className={`priority-${task.priority === 'medium' ? 'med' : task.priority === 'critical' ? 'crit' : task.priority}`}>
        {priorityLabel(task.priority)}
      </span>

      <span className={`status-${task.status === 'in-progress' ? 'progress' : task.status}`}>
        {statusLabel(task.status)}
      </span>

      <span style={{ color:'var(--text2)' }}>{task.dueDate ? formatDate(task.dueDate) : '—'}</span>

      <div className="flex gap-1">
        <button
          onClick={() => dispatch(openTaskModal(task._id))}
          className="p-1.5 rounded-lg transition-colors"
          style={{ color:'var(--text3)' }}
          onMouseEnter={e=>(e.currentTarget.style.color='var(--primary)')}
          onMouseLeave={e=>(e.currentTarget.style.color='var(--text3)')}
        >
          <Edit2 size={13} />
        </button>
        <button
          onClick={() => { dispatch(deleteTaskLocal(task._id)); toast.success('Task deleted') }}
          className="p-1.5 rounded-lg transition-colors"
          style={{ color:'var(--text3)' }}
          onMouseEnter={e=>(e.currentTarget.style.color='var(--danger)')}
          onMouseLeave={e=>(e.currentTarget.style.color='var(--text3)')}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}
