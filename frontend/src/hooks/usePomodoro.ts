import { useState, useEffect, useRef, useCallback } from 'react'

export type PomodoroPhase = 'work' | 'short-break' | 'long-break'

const DURATIONS: Record<PomodoroPhase, number> = {
  'work':        25 * 60,
  'short-break': 5  * 60,
  'long-break':  15 * 60,
}

export function usePomodoro() {
  const [phase,     setPhase]     = useState<PomodoroPhase>('work')
  const [timeLeft,  setTimeLeft]  = useState(DURATIONS['work'])
  const [running,   setRunning]   = useState(false)
  const [session,   setSession]   = useState(1)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clear = () => { if (intervalRef.current) clearInterval(intervalRef.current) }

  const start = useCallback(() => {
    setRunning(true)
    intervalRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clear()
          setRunning(false)
          // advance phase
          setPhase(p => {
            if (p === 'work') {
              setSession(s => {
                if ((s) % 4 === 0) { setTimeLeft(DURATIONS['long-break']); return s + 1 }
                setTimeLeft(DURATIONS['short-break'])
                return s + 1
              })
              return session % 4 === 0 ? 'long-break' : 'short-break'
            }
            setTimeLeft(DURATIONS['work'])
            return 'work'
          })
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [session])

  const pause  = useCallback(() => { clear(); setRunning(false) }, [])
  const reset  = useCallback(() => { clear(); setRunning(false); setTimeLeft(DURATIONS[phase]) }, [phase])
  const skip   = useCallback(() => {
    clear(); setRunning(false)
    const next: PomodoroPhase = phase === 'work' ? 'short-break' : 'work'
    setPhase(next)
    setTimeLeft(DURATIONS[next])
  }, [phase])

  useEffect(() => () => clear(), [])

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const ss = String(timeLeft % 60).padStart(2, '0')

  return { phase, timeLeft, running, session, mm, ss, start, pause, reset, skip }
}
