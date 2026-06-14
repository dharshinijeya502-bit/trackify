import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const ROLES = [
  { emoji:'🎓', title:'Students',        sub:'Assignment & exam management',   items:['Track assignments with due dates and priorities','Build weekly study schedules automatically','Set exam countdown timers with revision plans','Organize notes and resources by subject'], tip:'Break large assignments into daily subtasks to avoid last-minute panic' },
  { emoji:'👩‍🏫', title:'Teachers',        sub:'Classroom & curriculum planning', items:['Plan lessons with time-blocked schedules','Track student evaluation deadlines','Manage assignment distribution and feedback','Schedule parent-teacher communications'], tip:'Use templates for recurring lesson plan structures to save time' },
  { emoji:'👨‍🏫', title:'Professors',      sub:'Research & academic leadership',  items:['Track research milestones and funding deadlines','Manage multiple student thesis projects','Schedule paper submission timelines','Coordinate conference presentations'], tip:'Link task dependencies so research phases automatically unlock' },
  { emoji:'🏠', title:'Home Managers',   sub:'Family & household coordination',  items:['Create recurring chore schedules for all family members','Plan grocery lists linked to meal plans','Manage family events and appointments','Track home maintenance and repairs'], tip:'Share family boards so everyone knows their responsibilities' },
  { emoji:'💼', title:'Employees',       sub:'Project & workflow management',    items:['Organize work tasks by project and priority','Prepare for meetings with linked action items','Track deadlines and report to managers','Log time with the Pomodoro integration'], tip:'Use the Pomodoro timer to maintain focus during deep work sessions' },
  { emoji:'🏢', title:'Business Owners', sub:'Team & resource management',       items:['Assign and monitor team-wide tasks','Track project progress with analytics','Allocate resources across departments','Review productivity reports and KPIs'], tip:'Weekly analytics reviews help identify team bottlenecks early' },
]

export default function UsesPage() {
  return (
    <div style={{ background:'var(--bg)', color:'var(--text)' }}>
      {/* Navbar */}
      <nav className="flex items-center px-12 py-4 sticky top-0 z-50" style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)' }}>
        <Link to="/" className="font-bold text-lg">⚡ Track<span style={{ color:'var(--primary)' }}>ify</span></Link>
        <div className="flex gap-6 ml-12 text-sm" style={{ color:'var(--text2)' }}>
          <Link to="/" className="hover:text-[var(--primary)] transition-colors">Home</Link>
          <a className="cursor-pointer hover:text-[var(--primary)] transition-colors">Features</a>
          <a className="cursor-pointer hover:text-[var(--primary)] transition-colors">Pricing</a>
        </div>
        <div className="flex gap-2 ml-auto">
          <Link to="/login"><button className="btn-ghost text-sm px-4 py-2">Sign in</button></Link>
          <Link to="/register"><button className="btn-primary text-sm px-4 py-2">Get Started</button></Link>
        </div>
      </nav>

      <div className="px-12 py-12">
        {/* Hero */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          className="rounded-2xl text-center py-16 mb-10"
          style={{ background:'linear-gradient(135deg,rgba(99,102,241,0.12),rgba(6,182,212,0.08))', border:'1px solid var(--border)' }}>
          <div className="text-5xl mb-4">🎯</div>
          <h2 className="text-4xl font-bold mb-3" style={{ color:'var(--text)' }}>How Trackify Works for You</h2>
          <p className="max-w-lg mx-auto" style={{ color:'var(--text2)' }}>
            No matter your role, Trackify adapts to your unique workflow and productivity needs
          </p>
        </motion.div>

        {/* Role cards */}
        <div className="grid grid-cols-3 gap-5 mb-12">
          {ROLES.map((r,i) => (
            <motion.div key={r.title} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay:i*0.07 }}
              className="card overflow-hidden transition-all duration-300"
              onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--primary)'; (e.currentTarget as HTMLElement).style.transform='translateY(-2px)' }}
              onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='var(--border)'; (e.currentTarget as HTMLElement).style.transform='translateY(0)' }}>
              <div className="flex items-center gap-3 p-5" style={{ borderBottom:'1px solid var(--border)' }}>
                <span className="text-4xl">{r.emoji}</span>
                <div>
                  <div className="font-semibold" style={{ color:'var(--text)' }}>{r.title}</div>
                  <div className="text-xs" style={{ color:'var(--text3)' }}>{r.sub}</div>
                </div>
              </div>
              <div className="p-5">
                <ul className="space-y-2 mb-4">
                  {r.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color:'var(--text2)', borderBottom:'1px solid var(--border)', paddingBottom:8 }}>
                      <span style={{ color:'var(--primary)', flexShrink:0, fontWeight:700 }}>→</span>{item}
                    </li>
                  ))}
                </ul>
                <div className="rounded-lg px-3 py-2 text-xs" style={{ background:'rgba(16,185,129,0.08)', border:'1px solid rgba(16,185,129,0.2)', color:'var(--success)' }}>
                  💡 Tip: {r.tip}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-16">
          <Link to="/register"><button className="btn-primary px-8 py-3 text-base">Start managing smarter →</button></Link>
        </div>
      </div>

      <footer className="flex items-center justify-between px-12 py-8" style={{ background:'var(--bg2)', borderTop:'1px solid var(--border)' }}>
        <Link to="/" className="font-bold">⚡ Track<span style={{ color:'var(--primary)' }}>ify</span></Link>
        <div className="flex gap-6 text-sm" style={{ color:'var(--text3)' }}>
          {['Privacy Policy','Terms','Contact'].map(l=><a key={l} className="hover:text-[var(--primary)] cursor-pointer transition-colors">{l}</a>)}
        </div>
        <span className="text-xs" style={{ color:'var(--text3)' }}>© 2025 Trackify</span>
      </footer>
    </div>
  )
}
