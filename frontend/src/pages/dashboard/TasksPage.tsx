import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { openTaskModal } from '../../store/slices/uiSlice'
import TaskRow from '../../components/tasks/TaskRow'

type FilterKey = 'all' | 'pending' | 'in-progress' | 'completed' | 'overdue'

export default function TasksPage() {
  const dispatch = useAppDispatch()
  const { items: tasks } = useAppSelector(s => s.tasks)
  const [filter, setFilter] = useState<FilterKey>('all')

  const counts = {
    all:          tasks.length,
    pending:      tasks.filter(t=>t.status==='pending').length,
    'in-progress':tasks.filter(t=>t.status==='in-progress').length,
    completed:    tasks.filter(t=>t.status==='completed').length,
    overdue:      tasks.filter(t=>t.status!=='completed' && new Date(t.dueDate) < new Date('2025-06-13')).length,
  }

  const filtered = tasks.filter(t => {
    if (filter === 'all') return true
    if (filter === 'overdue') return t.status!=='completed' && new Date(t.dueDate) < new Date('2025-06-13')
    return t.status === filter
  })

  const TABS: { key: FilterKey; label: string; danger?: boolean }[] = [
    { key:'all',          label:`All (${counts.all})` },
    { key:'pending',      label:`Pending (${counts.pending})` },
    { key:'in-progress',  label:`In Progress (${counts['in-progress']})` },
    { key:'completed',    label:`Completed (${counts.completed})` },
    { key:'overdue',      label:`Overdue (${counts.overdue})`, danger:true },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold" style={{ color:'var(--text)' }}>My Tasks</h2>
          <p className="text-sm mt-1" style={{ color:'var(--text2)' }}>Manage all your tasks in one place</p>
        </div>
        <button onClick={() => dispatch(openTaskModal(null))} className="btn-primary flex items-center gap-1.5 text-sm">
          <Plus size={15} /> Create Task
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className="text-xs px-3.5 py-2 rounded-lg font-medium transition-all"
            style={{
              marginLeft: tab.danger ? 'auto' : 0,
              background: filter===tab.key ? (tab.danger ? 'var(--danger)' : 'var(--primary)') : 'transparent',
              color:      filter===tab.key ? '#fff' : (tab.danger ? 'var(--danger)' : 'var(--text2)'),
              border:     `1px solid ${filter===tab.key ? 'transparent' : (tab.danger ? 'var(--danger)' : 'var(--border)')}`,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="grid gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wider"
          style={{ gridTemplateColumns:'2fr 1fr 1fr 1fr 80px', background:'var(--bg3)', color:'var(--text3)' }}>
          <div>Task</div><div>Priority</div><div>Status</div><div>Due Date</div><div>Actions</div>
        </div>
        {filtered.map(t => <TaskRow key={t._id} task={t} />)}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-sm" style={{ color:'var(--text3)' }}>No tasks match this filter.</div>
        )}
      </div>
    </div>
  )
}
