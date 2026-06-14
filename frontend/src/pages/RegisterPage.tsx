import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { registerThunk } from '../store/slices/authSlice'

export default function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { loading, error } = useAppSelector(s => s.auth)
  const [form,    setForm]    = useState({ firstName:'', lastName:'', email:'', password:'', confirm:'', terms:false })
  const [showP,   setShowP]   = useState(false)
  const [passErr, setPassErr] = useState('')

  const set = (k: string, v: any) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirm) { setPassErr('Passwords do not match'); return }
    if (form.password.length < 8)       { setPassErr('Password must be at least 8 characters'); return }
    setPassErr('')
    try {
      await dispatch(registerThunk({ name:`${form.firstName} ${form.lastName}`, email:form.email, password:form.password, role:'Employee' })).unwrap()
      navigate('/role')
    } catch {}
  }

  return (
    <div className="min-h-screen flex" style={{ background:'var(--bg)' }}>
      {/* Left */}
      <motion.div initial={{ opacity:0, x:-40 }} animate={{ opacity:1, x:0 }}
        className="hidden lg:flex flex-1 flex-col items-center justify-center p-12"
        style={{ background:'var(--bg2)', borderRight:'1px solid var(--border)' }}>
        <div className="text-7xl mb-6">🚀</div>
        <h2 className="text-2xl font-bold mb-3 text-center" style={{ color:'var(--text)' }}>Start your productivity journey</h2>
        <p className="text-center max-w-xs leading-relaxed mb-10" style={{ color:'var(--text2)' }}>
          Join thousands of users who manage their work smarter with Trackify.
        </p>
        <div className="space-y-3 w-full max-w-xs">
          {[{ icon:'✅', text:'Free forever plan available' },{ icon:'🔒', text:'Enterprise-grade security' },{ icon:'📱', text:'Works on all devices' },{ icon:'🌍', text:'Multi-language support' }].map(f=>(
            <div key={f.text} className="flex items-center gap-3 text-sm" style={{ color:'var(--text2)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background:'rgba(99,102,241,0.1)' }}>{f.icon}</div>
              {f.text}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-md">
          <Link to="/" className="text-xs mb-8 block" style={{ color:'var(--text3)' }}>← Back to home</Link>
          <h2 className="text-2xl font-bold mb-1" style={{ color:'var(--text)' }}>Create account</h2>
          <p className="text-sm mb-6" style={{ color:'var(--text2)' }}>
            Already have one? <Link to="/login" style={{ color:'var(--primary)' }}>Sign in</Link>
          </p>

          {(error || passErr) && (
            <div className="text-sm mb-4 px-3 py-2 rounded-lg" style={{ background:'rgba(239,68,68,0.1)', color:'var(--danger)' }}>{error || passErr}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">First name</label><input className="input" placeholder="John" value={form.firstName} onChange={e=>set('firstName',e.target.value)} required /></div>
              <div><label className="label">Last name</label><input className="input" placeholder="Doe" value={form.lastName} onChange={e=>set('lastName',e.target.value)} required /></div>
            </div>
            <div><label className="label">Email</label><input className="input" type="email" placeholder="you@company.com" value={form.email} onChange={e=>set('email',e.target.value)} required /></div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input className="input pr-10" type={showP?'text':'password'} placeholder="Min. 8 characters" value={form.password} onChange={e=>set('password',e.target.value)} required />
                <button type="button" onClick={()=>setShowP(!showP)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color:'var(--text3)' }}>
                  {showP ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>
            <div><label className="label">Confirm password</label><input className="input" type="password" placeholder="Repeat password" value={form.confirm} onChange={e=>set('confirm',e.target.value)} required /></div>
            <label className="flex items-start gap-2 cursor-pointer text-sm" style={{ color:'var(--text2)' }}>
              <input type="checkbox" checked={form.terms} onChange={e=>set('terms',e.target.checked)} className="mt-0.5 accent-[var(--primary)]" required />
              I agree to the <span style={{ color:'var(--primary)' }}>Terms & Conditions</span> and <span style={{ color:'var(--primary)' }}>Privacy Policy</span>
            </label>
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 text-sm">
              {loading ? 'Creating account…' : 'Create account →'}
            </button>
          </form>

          <div className="flex items-center my-5">
            <div className="flex-1 h-px" style={{ background:'var(--border)' }} />
            <span className="px-3 text-xs" style={{ color:'var(--text3)' }}>or sign up with</span>
            <div className="flex-1 h-px" style={{ background:'var(--border)' }} />
          </div>
          <div className="flex gap-3">
            <button className="btn-ghost flex-1 flex items-center justify-center gap-2 py-2.5 text-sm">🔵 Google</button>
            <button className="btn-ghost flex-1 flex items-center justify-center gap-2 py-2.5 text-sm">⚫ GitHub</button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
