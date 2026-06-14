import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Plus, Trash2 } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { closeTaskModal } from '../../store/slices/uiSlice'
import { addTaskLocal, updateTaskLocal, type Task, type Priority, type Status } from '../../store/slices/tasksSlice'
import { generateId } from '../../utils/helpers'
import toast from 'react-hot-toast'

const EMPTY: Omit<Task,'_id'|'createdAt'|'updatedAt'> = {
  title:'', description:'', category:'Work', priority:'medium',
  status:'pending', dueDate:'', tags:[], subtasks:[], recurring:false,
}

export default function TaskModal() {
  const dispatch      = useAppDispatch()
  const { editingTaskId } = useAppSelector(s => s.ui)
  const { items }         = useAppSelector(s => s.tasks)
  const existing          = items.find(t => t._id === editingTaskId)

  const [form,    setForm]    = useState({ ...EMPTY, ...existing })
  const [tagInput, setTagInput] = useState('')

  useEffect(() => {
    if (existing) setForm({ ...EMPTY, ...existing })
  }, [editingTaskId])

  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }))

  const addTag = () => {
    const t = tagInput.trim()
    if (t && !form.tags.includes(t)) { set('tags', [...form.tags, t]); setTagInput('') }
  }
  const removeTag = (t: string) => set('tags', form.tags.filter(x => x !== t))

  const addSubtask = () => set('subtasks', [...form.subtasks, { id: generateId(), title:'', done:false }])
  const updateSubtask = (id: string, title: string) =>
    set('subtasks', form.subtasks.map(s => s.id === id ? { ...s, title } : s))
  const removeSubtask = (id: string) => set('subtasks', form.subtasks.filter(s => s.id !== id))

  const handleSave = () => {
    if (!form.title.trim()) { toast.error('Task title is required'); return }
    const now = new Date().toISOString()
    if (existing) {
      dispatch(updateTaskLocal({ id: existing._id, changes: form }))
      toast.success('Task updated!')
    } else {
      dispatch(addTaskLocal({ ...form, _id: generateId(), createdAt:now, updatedAt:now }))
      toast.success('Task created!')
    }
    dispatch(closeTaskModal())
  }

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) dispatch(closeTaskModal()) }}>
      <motion.div
        initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }}
        className="modal w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom:'1px solid var(--border)' }}>
          <h3 className="font-semibold text-base" style={{ color:'var(--text)' }}>
            {existing ? '✏️ Edit Task' : '➕ New Task'}
          </h3>
          <button onClick={() => dispatch(closeTaskModal())} className="icon-btn"><X size={18} /></button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="label">Title *</label>
            <input className="input" placeholder="What needs to be done?" value={form.title} onChange={e=>set('title',e.target.value)} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="input resize-none" rows={3} placeholder="Add details…" value={form.description} onChange={e=>set('description',e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={e=>set('category',e.target.value)}>
                {['Work','Personal','Learning','Health','Research','DevOps','UX','Finance'].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Priority</label>
              <select className="input" value={form.priority} onChange={e=>set('priority',e.target.value as Priority)}>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔵 High</option>
                <option value="critical">🔴 Critical</option>
              </select>
            </div>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={e=>set('status',e.target.value as Status)}>
                <option value="pending">📋 Pending</option>
                <option value="in-progress">⏳ In Progress</option>
                <option value="completed">✅ Completed</option>
                <option value="cancelled">❌ Cancelled</option>
              </select>
            </div>
            <div>
              <label className="label">Due Date</label>
              <input className="input" type="date" value={form.dueDate} onChange={e=>set('dueDate',e.target.value)} />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="label">Tags</label>
            <div className="flex flex-wrap gap-2 p-2.5 rounded-lg min-h-[42px] cursor-text"
              style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
              {form.tags.map(t => (
                <span key={t} className="tag flex items-center gap-1 cursor-pointer" onClick={() => removeTag(t)}>
                  {t} <X size={10} />
                </span>
              ))}
              <input
                className="bg-transparent outline-none text-sm flex-1 min-w-[80px]"
                style={{ color:'var(--text)' }}
                placeholder="Add tag…"
                value={tagInput}
                onChange={e=>setTagInput(e.target.value)}
                onKeyDown={e=>{ if(e.key==='Enter'||e.key===','){e.preventDefault();addTag()} }}
              />
            </div>
          </div>

          {/* Recurring */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.recurring} onChange={e=>set('recurring',e.target.checked)}
              className="w-4 h-4 rounded accent-[var(--primary)]" />
            <span className="text-sm" style={{ color:'var(--text2)' }}>Recurring Task</span>
          </label>

          {/* Subtasks */}
          <div>
            <label className="label">Subtasks</label>
            <div className="space-y-2">
              {form.subtasks.map(s => (
                <div key={s.id} className="flex items-center gap-2">
                  <input type="checkbox" checked={s.done}
                    onChange={e=>set('subtasks', form.subtasks.map(x=>x.id===s.id?{...x,done:e.target.checked}:x))}
                    className="accent-[var(--primary)]" />
                  <input className="input flex-1 py-1.5 text-xs" value={s.title}
                    onChange={e=>updateSubtask(s.id, e.target.value)} placeholder="Subtask title…" />
                  <button onClick={()=>removeSubtask(s.id)} style={{ color:'var(--text3)' }}><Trash2 size={14} /></button>
                </div>
              ))}
              <button onClick={addSubtask} className="flex items-center gap-1.5 text-xs py-1" style={{ color:'var(--primary)' }}>
                <Plus size={14} /> Add subtask
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-2 justify-end px-6 py-4" style={{ borderTop:'1px solid var(--border)' }}>
          <button className="btn-ghost" onClick={() => dispatch(closeTaskModal())}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>{existing ? 'Save Changes' : 'Create Task ✓'}</button>
        </div>
      </motion.div>
    </div>
  )
}
