import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd'
import { Plus } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { openTaskModal } from '../../store/slices/uiSlice'
import { updateTaskLocal, type Status } from '../../store/slices/tasksSlice'
import { formatDate, priorityLabel } from '../../utils/helpers'

const COLUMNS: { id: Status; label: string; color: string }[] = [
  { id:'pending',     label:'Backlog',     color:'var(--text3)' },
  { id:'in-progress', label:'In Progress', color:'var(--warning)' },
  { id:'completed',   label:'Done',        color:'var(--success)' },
  { id:'cancelled',   label:'Cancelled',   color:'var(--danger)' },
]

export default function KanbanPage() {
  const dispatch = useAppDispatch()
  const { items: tasks } = useAppSelector(s => s.tasks)

  const onDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result
    if (!destination) return
    const newStatus = destination.droppableId as Status
    dispatch(updateTaskLocal({ id: draggableId, changes: { status: newStatus } }))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold" style={{ color:'var(--text)' }}>Kanban Board</h2>
          <p className="text-sm mt-1" style={{ color:'var(--text2)' }}>Drag and drop tasks across stages</p>
        </div>
        <button onClick={() => dispatch(openTaskModal(null))} className="btn-primary flex items-center gap-1.5 text-sm">
          <Plus size={15} /> Add Task
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-4 gap-4">
          {COLUMNS.map(col => {
            const colTasks = tasks.filter(t => t.status === col.id)
            return (
              <Droppable droppableId={col.id} key={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="card p-4 min-h-[420px] transition-colors"
                    style={{ background: snapshot.isDraggingOver ? 'var(--card2)' : 'var(--card)' }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color:'var(--text)' }}>
                        <span className="w-2 h-2 rounded-full" style={{ background:col.color }} />
                        {col.label}
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background:'var(--bg3)', color:'var(--text2)' }}>{colTasks.length}</span>
                    </div>

                    {colTasks.map((t, idx) => (
                      <Draggable draggableId={t._id} index={idx} key={t._id}>
                        {(p, snap) => (
                          <div
                            ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps}
                            onClick={() => dispatch(openTaskModal(t._id))}
                            className="rounded-lg p-3 mb-2 cursor-pointer transition-all"
                            style={{
                              background:'var(--bg3)',
                              border: `1px solid ${snap.isDragging ? 'var(--primary)' : 'var(--border)'}`,
                              opacity: snap.isDragging ? 0.85 : 1,
                              transform: snap.isDragging ? 'rotate(1deg)' : 'none',
                              ...p.draggableProps.style,
                            }}
                          >
                            <p className="text-sm font-medium mb-2" style={{ color:'var(--text)' }}>{t.title}</p>
                            <div className="flex items-center gap-1.5 text-xs mb-2" style={{ color:'var(--text3)' }}>
                              📅 {t.dueDate ? formatDate(t.dueDate) : 'No date'}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              <span className={`priority-${t.priority === 'medium' ? 'med' : t.priority === 'critical' ? 'crit' : t.priority}`}>
                                {priorityLabel(t.priority)}
                              </span>
                              {t.tags.slice(0,2).map(tag => <span key={tag} className="tag">{tag}</span>)}
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}

                    <button
                      onClick={() => dispatch(openTaskModal(null))}
                      className="w-full py-2 rounded-lg border border-dashed text-xs flex items-center justify-center gap-1.5 mt-2 transition-colors"
                      style={{ borderColor:'var(--border)', color:'var(--text3)' }}
                      onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--primary)'; (e.currentTarget as HTMLElement).style.color='var(--primary)' }}
                      onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.color='var(--text3)' }}
                    >
                      <Plus size={13} /> Add card
                    </button>
                  </div>
                )}
              </Droppable>
            )
          })}
        </div>
      </DragDropContext>
    </div>
  )
}
