import { motion } from 'framer-motion'
import { X, Play, Pause, RotateCcw, SkipForward } from 'lucide-react'
import { usePomodoro } from '../../hooks/usePomodoro'
import { useAppDispatch } from '../../hooks/redux'
import { togglePomodoro } from '../../store/slices/uiSlice'

const PHASE_COLORS: Record<string, string> = {
  'work':        'var(--primary)',
  'short-break': 'var(--success)',
  'long-break':  'var(--accent)',
}

const PHASE_LABELS: Record<string, string> = {
  'work':        '🎯 Focus Time',
  'short-break': '☕ Short Break',
  'long-break':  '🌿 Long Break',
}

export default function PomodoroWidget() {
  const dispatch = useAppDispatch()
  const { phase, mm, ss, running, session, start, pause, reset, skip } = usePomodoro()

  return (
    <motion.div
      initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
      className="card p-5 mb-5 flex items-center gap-6"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color:'var(--text3)' }}>
          {PHASE_LABELS[phase]}
        </p>
        <div className="font-bold tabular-nums" style={{ fontSize:40, color:PHASE_COLORS[phase], lineHeight:1 }}>
          {mm}:{ss}
        </div>
        <p className="text-xs mt-1" style={{ color:'var(--text3)' }}>Session {session} of 4</p>
      </div>

      <div className="flex gap-2">
        <button onClick={running ? pause : start} className="btn-primary flex items-center gap-1.5">
          {running ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Start</>}
        </button>
        <button onClick={reset} className="btn-ghost flex items-center gap-1.5">
          <RotateCcw size={14} /> Reset
        </button>
        <button onClick={skip} className="btn-ghost flex items-center gap-1.5">
          <SkipForward size={14} /> Skip
        </button>
      </div>

      {/* Progress bar */}
      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background:'var(--border)' }}>
        <div className="h-full rounded-full transition-all duration-1000"
          style={{ background:PHASE_COLORS[phase], width:`${100 - (phase==='work' ? parseInt(mm)*4+parseInt(ss)/15 : 0)}%` }} />
      </div>

      <button onClick={() => dispatch(togglePomodoro())} className="icon-btn ml-auto">
        <X size={16} />
      </button>
    </motion.div>
  )
}
