import { motion } from 'framer-motion'
import { X, Play, Pause, RotateCcw } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { toggleFocusMode } from '../../store/slices/uiSlice'
import { usePomodoro } from '../../hooks/usePomodoro'

export default function FocusMode() {
  const dispatch  = useAppDispatch()
  const { items } = useAppSelector(s => s.tasks)
  const { mm, ss, running, start, pause, reset, phase } = usePomodoro()

  const currentTask = items.find(t => t.status === 'in-progress') ?? items[0]

  return (
    <motion.div
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background:'rgba(0,0,0,0.96)' }}
    >
      <button
        onClick={() => dispatch(toggleFocusMode())}
        className="absolute top-6 right-6 p-2 rounded-full"
        style={{ background:'rgba(255,255,255,0.08)', color:'rgba(255,255,255,0.5)' }}
      >
        <X size={20} />
      </button>

      <p className="text-xs uppercase tracking-[0.3em] mb-3 font-semibold"
        style={{ color:'rgba(255,255,255,0.35)' }}>Focus Mode</p>

      {currentTask && (
        <>
          <h2 className="text-3xl font-bold text-white text-center max-w-lg mb-2">{currentTask.title}</h2>
          <p className="text-base mb-8" style={{ color:'rgba(255,255,255,0.4)' }}>
            {currentTask.priority === 'critical' ? '🔴 Critical' : currentTask.priority === 'high' ? '🔵 High' : '🟡 Medium'} · Due {currentTask.dueDate}
          </p>
        </>
      )}

      <div className="font-bold tabular-nums text-center mb-2"
        style={{ fontSize:80, color:'var(--primary)', lineHeight:1, letterSpacing:-2 }}>
        {mm}:{ss}
      </div>
      <p className="mb-8 text-sm" style={{ color:'rgba(255,255,255,0.35)' }}>
        {phase === 'work' ? '🎯 Focus session' : '☕ Break time'}
      </p>

      <div className="flex gap-3">
        <button
          onClick={running ? pause : start}
          className="btn-primary flex items-center gap-2 px-6 py-3"
        >
          {running ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start Focus</>}
        </button>
        <button
          onClick={reset}
          className="btn-ghost flex items-center gap-2 px-6 py-3"
          style={{ borderColor:'rgba(255,255,255,0.15)', color:'rgba(255,255,255,0.5)' }}
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>
    </motion.div>
  )
}
