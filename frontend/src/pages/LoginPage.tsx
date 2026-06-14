import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { loginThunk, devLogin } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const { loading, error } = useAppSelector(s => s.auth)
  const [form,     setForm]     = useState({ email:'', password:'', remember:false })
  const [showPass, setShowPass] = useState(false)

  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await dispatch(loginThunk({ email: form.email, password: form.password })).unwrap()
      navigate('/role')
    } catch { /* error shown via Redux */ }
  }

  const handleDevLogin = () => {
    dispatch(devLogin())
    toast.success('Logged in as John Doe (demo)')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex" style={{ background:'var(--bg)' }}>
      {/* Left illustration */}
      <motion.div initial={{ opacity:0, x:-40 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}
        className="hidden lg:flex flex-1 flex-col items-center justify-center p-12"
        style={{ background:'var(--bg2)', borderRight:'1px solid var(--border)' }}>
        <div className="text-7xl mb-6">⚡</div>
        <h2 className="text-2xl font-bold mb-3 text-center" style={{ color:'var(--text)' }}>Welcome back to Trackify</h2>
        <p className="text-center max-w-xs leading-relaxed mb-10" style={{ color:'var(--text2)' }}>
          Your smart productivity companion. Manage tasks, track progress, and achieve goals faster.
        </p>
        <div className="space-y-3 w-full max-w-xs">
          {[
            { icon:'🎯', text:'Role-based personalized dashboards' },
            { icon:'🤝', text:'Real-time team collaboration' },
            { icon:'📊', text:'Advanced analytics & insights' },
            { icon:'🧠', text:'AI-powered task suggestions' },
          ].map(f => (
            <div key={f.text} className="flex items-center gap-3 text-sm" style={{ color:'var(--text2)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                style={{ background:'rgba(99,102,241,0.1)' }}>{f.icon}</div>
              {f.text}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }} className="w-full max-w-md">
          <Link to="/" className="text-xs mb-8 block" style={{ color:'var(--text3)' }}>← Back to home</Link>
          <h2 className="text-2xl font-bold mb-1" style={{ color:'var(--text)' }}>Sign in</h2>
          <p className="text-sm mb-7" style={{ color:'var(--text2)' }}>
            Don't have an account? <Link to="/register" style={{ color:'var(--primary)' }}>Create one</Link>
          </p>

          {error && (
            <div className="text-sm mb-4 px-3 py-2 rounded-lg" style={{ background:'rgba(239,68,68,0.1)', color:'var(--danger)' }}>{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email address</label>
              <input className="input" type="email" placeholder="you@company.com" value={form.email} onChange={e=>set('email',e.target.value)} required />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input className="input pr-10" type={showPass?'text':'password'} placeholder="Your password"
                  value={form.password} onChange={e=>set('password',e.target.value)} required />
                <button type="button" onClick={()=>setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color:'var(--text3)' }}>
                  {showPass ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer text-sm" style={{ color:'var(--text2)' }}>
                <input type="checkbox" checked={form.remember} onChange={e=>set('remember',e.target.checked)} className="accent-[var(--primary)]" />
                Remember me
              </label>
              <a className="text-sm cursor-pointer" style={{ color:'var(--primary)' }}>Forgot password?</a>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 text-sm">
              {loading ? 'Signing in…' : 'Sign in →'}
            </button>
          </form>

          <div className="flex items-center my-5">
            <div className="flex-1 h-px" style={{ background:'var(--border)' }} />
            <span className="px-3 text-xs" style={{ color:'var(--text3)' }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background:'var(--border)' }} />
          </div>

          <div className="flex gap-3 mb-4">
            {[{ icon:'🔵', label:'Google' },{ icon:'⚫', label:'GitHub' }].map(s=>(
              <button key={s.label} className="btn-ghost flex-1 flex items-center justify-center gap-2 py-2.5 text-sm">
                {s.icon} {s.label}
              </button>
            ))}
          </div>

          {/* Dev shortcut */}
          <button onClick={handleDevLogin}
            className="w-full py-2 text-xs rounded-lg border border-dashed transition-colors text-center cursor-pointer"
            style={{ borderColor:'var(--border2)', color:'var(--text3)' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--text)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--text3)')}
          >
            🔧 Quick demo login (no server needed)
          </button>
        </motion.div>
      </div>
    </div>
  )
}
