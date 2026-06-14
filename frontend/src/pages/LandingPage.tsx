import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeSwitcher from '../components/common/ThemeSwitcher'

const FEATURES = [
  { icon:'📝', title:'Smart Task Creation',    desc:'Rich tasks with subtasks, priorities, deadlines, and recurring schedules.' },
  { icon:'📅', title:'Calendar Integration',   desc:'Day, week, and month views with drag-and-drop scheduling.' },
  { icon:'📊', title:'Analytics Dashboard',    desc:'Track productivity trends and completion rates with beautiful charts.' },
  { icon:'🤝', title:'Team Collaboration',     desc:'Assign tasks, share updates, and manage permissions by role.' },
  { icon:'🔔', title:'Smart Notifications',    desc:'Real-time alerts for deadlines, assignments, and team activity.' },
  { icon:'🧠', title:'AI Suggestions',         desc:'Intelligent task recommendations and productivity insights.' },
  { icon:'🎯', title:'Kanban Board',           desc:'Visualize workflows with drag-and-drop Kanban boards.' },
  { icon:'⏱️', title:'Pomodoro Timer',         desc:'Built-in focus timer with work sessions and break tracking.' },
  { icon:'🌙', title:'3 Visual Themes',        desc:'Dark, light, and eye-protection modes with smooth transitions.' },
]

const STATS = [
  { label:'Tasks Completed', target:1240, suffix:'K+' },
  { label:'Active Users',    target:85,   suffix:'K+' },
  { label:'Productivity ↑',  target:43,   suffix:'%' },
  { label:'Teams Managed',   target:12,   suffix:'K+' },
]

const TESTIMONIALS = [
  { name:'Sarah Reynolds', role:'Product Lead, TechCorp', initials:'SR', color:'#6366F1', text:'"Trackify transformed how our team manages projects. The Kanban and AI suggestions save us hours every week."' },
  { name:'Dr. Michael Kim',  role:'Professor, MIT',         initials:'MK', color:'#10B981', text:'"Managing research, teaching, and publications is complex. Trackify keeps everything organized with perfect role customization."' },
  { name:'Arjun Patel',      role:'Engineering Student, IIT',initials:'AP', color:'#F59E0B', text:'"The eye protection mode is a game-changer for late-night study sessions. This app genuinely helps me stay on top of everything."' },
]

const ROLES = [
  { emoji:'🎓', label:'Students',      items:['Assignment tracking','Exam planning','Study scheduler'] },
  { emoji:'👩‍🏫', label:'Teachers',      items:['Lesson planning','Student evaluation','Assignments'] },
  { emoji:'👨‍🏫', label:'Professors',    items:['Research tracking','Supervision','Publications'] },
  { emoji:'🏠', label:'Home Managers', items:['Chores planner','Grocery lists','Family events'] },
  { emoji:'💼', label:'Employees',     items:['Project tasks','Meeting prep','Deadline alerts'] },
  { emoji:'🏢', label:'Biz Owners',    items:['Team management','Project monitoring','KPIs'] },
]

function AnimatedCounter({ target, suffix }: { target:number; suffix:string }) {
  const ref  = useRef<HTMLSpanElement>(null)
  const done = useRef(false)
  useEffect(() => {
    if (done.current || !ref.current) return
    done.current = true
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) { start = target; clearInterval(timer) }
      if (ref.current) ref.current.textContent = Math.round(start) + suffix
    }, 16)
    return () => clearInterval(timer)
  }, [target, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div style={{ background:'var(--bg)', color:'var(--text)' }}>
      {/* Navbar */}
      <nav className="flex items-center px-12 py-4 sticky top-0 z-50" style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)' }}>
        <span className="font-bold text-lg">⚡ Track<span style={{ color:'var(--primary)' }}>ify</span></span>
        <div className="flex gap-6 ml-12 text-sm" style={{ color:'var(--text2)' }}>
          <Link to="/uses" className="hover:text-[var(--primary)] transition-colors">Uses</Link>
          <a className="hover:text-[var(--primary)] transition-colors cursor-pointer">Features</a>
          <a className="hover:text-[var(--primary)] transition-colors cursor-pointer">Pricing</a>
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <ThemeSwitcher />
          <Link to="/login"><button className="btn-ghost text-sm px-4 py-2">Sign in</button></Link>
          <Link to="/register"><button className="btn-primary text-sm px-4 py-2">Get Started</button></Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-6">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}>
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium mb-6"
            style={{ background:'rgba(99,102,241,0.1)', border:'1px solid rgba(99,102,241,0.25)', color:'var(--primary)' }}>
            ✨ New: AI-powered task suggestions
          </span>
          <h1 className="font-extrabold mb-5 leading-tight" style={{ fontSize:'clamp(36px,6vw,64px)' }}>
            Manage Tasks{' '}
            <span className="gradient-text">Smarter,<br />Not Harder</span>
          </h1>
          <p className="text-lg mb-8 max-w-lg mx-auto leading-relaxed" style={{ color:'var(--text2)' }}>
            The all-in-one productivity platform for individuals and teams. Plan, track, and deliver results.
          </p>
          <div className="flex gap-3 justify-center mb-16">
            <button onClick={() => navigate('/register')} className="btn-primary px-7 py-3 text-base">🚀 Get Started Free</button>
            <button className="btn-ghost px-7 py-3 text-base">▶ Watch Demo</button>
          </div>

          {/* Mini dashboard preview */}
          <motion.div initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2, duration:0.5 }}
            className="max-w-3xl mx-auto card p-5">
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[{n:47,l:'Total',c:'var(--text)'},{n:31,l:'Done',c:'var(--success)'},{n:12,l:'Active',c:'var(--warning)'},{n:4,l:'Overdue',c:'var(--danger)'}].map(s=>(
                <div key={s.l} className="rounded-lg p-3 text-center" style={{ background:'var(--bg3)' }}>
                  <div className="text-2xl font-bold" style={{ color:s.c }}>{s.n}</div>
                  <div className="text-xs mt-0.5" style={{ color:'var(--text3)' }}>{s.l}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[{col:'In Progress',c:'var(--warning)',tasks:['📊 Q4 Report','🎨 Design System']},{col:'Review',c:'var(--accent)',tasks:['✅ User Tests']},{col:'Done',c:'var(--success)',tasks:['Auth Module','DB Schema']}].map(col=>(
                <div key={col.col} className="rounded-lg p-3" style={{ background:'var(--bg3)' }}>
                  <div className="flex items-center gap-1.5 mb-2 font-semibold" style={{ color:'var(--text)' }}>
                    <span className="w-2 h-2 rounded-full" style={{ background:col.c }} />{col.col}
                  </div>
                  {col.tasks.map(t=><div key={t} className="rounded p-1.5 mb-1" style={{ background:'var(--card)', color:'var(--text2)' }}>{t}</div>)}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-4 gap-0" style={{ background:'var(--bg2)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        {STATS.map((s,i)=>(
          <div key={s.label} className="text-center py-10" style={{ borderRight: i<3 ? '1px solid var(--border)' : '' }}>
            <div className="text-4xl font-extrabold mb-1" style={{ color:'var(--primary)' }}>
              <AnimatedCounter target={s.target} suffix={s.suffix} />
            </div>
            <div className="text-sm" style={{ color:'var(--text2)' }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="px-12 py-20">
        <h2 className="text-3xl font-bold text-center mb-3" style={{ color:'var(--text)' }}>Everything to stay productive</h2>
        <p className="text-center mb-10" style={{ color:'var(--text2)' }}>Powerful features for every workflow</p>
        <div className="grid grid-cols-3 gap-5">
          {FEATURES.map((f,i)=>(
            <motion.div key={f.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.05 }}
              className="card p-6 transition-all duration-300 cursor-default"
              onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--primary)'; (e.currentTarget as HTMLElement).style.transform='translateY(-2px)' }}
              onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.transform='translateY(0)' }}
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2" style={{ color:'var(--text)' }}>{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color:'var(--text2)' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-12 py-20" style={{ background:'var(--bg2)' }}>
        <h2 className="text-3xl font-bold text-center mb-10" style={{ color:'var(--text)' }}>Loved by teams worldwide</h2>
        <div className="grid grid-cols-3 gap-5">
          {TESTIMONIALS.map((t,i)=>(
            <motion.div key={t.name} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }}
              className="card p-6">
              <div className="text-sm mb-1" style={{ color:'var(--warning)' }}>★★★★★</div>
              <p className="text-sm italic leading-relaxed mb-4" style={{ color:'var(--text2)' }}>{t.text}</p>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background:t.color }}>{t.initials}</div>
                <div>
                  <p className="text-sm font-semibold" style={{ color:'var(--text)' }}>{t.name}</p>
                  <p className="text-xs" style={{ color:'var(--text3)' }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section className="px-12 py-20">
        <h2 className="text-3xl font-bold text-center mb-2" style={{ color:'var(--text)' }}>Built for every role</h2>
        <p className="text-center mb-10" style={{ color:'var(--text2)' }}>Trackify adapts to your world</p>
        <div className="grid grid-cols-3 gap-4 mb-8">
          {ROLES.map(r=>(
            <div key={r.label} className="card p-5 transition-all duration-200 cursor-pointer"
              onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--primary)' }}
              onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--border)' }}>
              <div className="text-3xl mb-2">{r.emoji}</div>
              <h3 className="font-semibold mb-2" style={{ color:'var(--text)' }}>{r.label}</h3>
              <ul className="text-xs space-y-1" style={{ color:'var(--text2)' }}>
                {r.items.map(i=><li key={i} className="flex items-center gap-2"><span style={{ color:'var(--success)', fontWeight:700 }}>✓</span>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/uses"><button className="btn-ghost px-6 py-2.5 text-sm" style={{ color:'var(--primary)', borderColor:'var(--primary)' }}>Explore all use cases →</button></Link>
        </div>
      </section>

      {/* CTA */}
      <section className="px-12 py-20 text-center" style={{ background:'var(--bg2)' }}>
        <h2 className="text-4xl font-bold mb-4" style={{ color:'var(--text)' }}>Ready to work smarter?</h2>
        <p className="mb-8" style={{ color:'var(--text2)' }}>Join thousands of teams who manage their work with Trackify.</p>
        <button onClick={() => navigate('/register')} className="btn-primary px-8 py-3.5 text-base">🚀 Start for Free Today</button>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between px-12 py-8" style={{ background:'var(--bg)', borderTop:'1px solid var(--border)' }}>
        <span className="font-bold">⚡ Track<span style={{ color:'var(--primary)' }}>ify</span></span>
        <div className="flex gap-6 text-sm" style={{ color:'var(--text3)' }}>
          {['About','Contact','Privacy Policy','Terms','Blog'].map(l=><a key={l} className="hover:text-[var(--primary)] cursor-pointer transition-colors">{l}</a>)}
        </div>
        <span className="text-xs" style={{ color:'var(--text3)' }}>© 2025 Trackify</span>
      </footer>
    </div>
  )
}
