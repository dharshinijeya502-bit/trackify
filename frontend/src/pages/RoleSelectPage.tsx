import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAppDispatch } from '../hooks/redux'
import { setRole } from '../store/slices/authSlice'

const ROLES = [
  { id:'Student',       emoji:'🎓', desc:'Assignments & study planning' },
  { id:'Teacher',       emoji:'👩‍🏫', desc:'Classes & lesson planning' },
  { id:'Professor',     emoji:'👨‍🏫', desc:'Research & publication tracking' },
  { id:'Home Manager',  emoji:'🏠', desc:'Family & household tasks' },
  { id:'Employee',      emoji:'💼', desc:'Projects & meetings' },
  { id:'Business Owner',emoji:'🏢', desc:'Team & resource management' },
  { id:'Other',         emoji:'👤', desc:'Custom setup' },
]

export default function RoleSelectPage() {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const [selected, setSelected] = useState('')

  const handleContinue = () => {
    if (selected) dispatch(setRole(selected))
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-16 px-6" style={{ background:'var(--bg)' }}>
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-3xl text-center">
        <div className="text-5xl mb-4">👋</div>
        <h2 className="text-3xl font-bold mb-2" style={{ color:'var(--text)' }}>Who are you?</h2>
        <p className="mb-10" style={{ color:'var(--text2)' }}>We'll personalize your dashboard based on your role</p>

        <div className="grid grid-cols-4 gap-4 mb-10">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity:0, scale:0.9 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setSelected(r.id)}
              className="card p-5 text-center cursor-pointer transition-all duration-200"
              style={{
                borderColor: selected===r.id ? 'var(--primary)' : 'var(--border)',
                background:  selected===r.id ? 'rgba(99,102,241,0.08)' : 'var(--card)',
                boxShadow:   selected===r.id ? '0 0 0 2px var(--primary)' : '',
                transform:   selected===r.id ? 'translateY(-2px)' : '',
              }}
            >
              <div className="text-4xl mb-2">{r.emoji}</div>
              <div className="font-semibold text-sm mb-1" style={{ color:'var(--text)' }}>{r.id}</div>
              <div className="text-xs" style={{ color:'var(--text3)' }}>{r.desc}</div>
            </motion.div>
          ))}
        </div>

        <button
          onClick={handleContinue}
          className="btn-primary px-8 py-3 text-base"
          style={{ opacity: selected ? 1 : 0.5 }}
        >
          Continue to Dashboard →
        </button>
        <p className="text-xs mt-3 cursor-pointer" style={{ color:'var(--text3)' }} onClick={handleContinue}>
          Skip for now
        </p>
      </motion.div>
    </div>
  )
}
