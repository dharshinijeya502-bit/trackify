import { motion } from 'framer-motion'

const ROLES = [
  { emoji:'🎓', title:'Students',        sub:'Assignment & exam management',   items:['Track assignments with due dates and priorities','Build weekly study schedules automatically','Set exam countdown timers with revision plans'], tip:'Break large assignments into daily subtasks to avoid last-minute panic' },
  { emoji:'👩‍🏫', title:'Teachers',        sub:'Classroom & curriculum planning', items:['Plan lessons with time-blocked schedules','Track student evaluation deadlines','Manage assignment distribution and feedback'], tip:'Use templates for recurring lesson plan structures to save time' },
  { emoji:'👨‍🏫', title:'Professors',      sub:'Research & academic leadership',  items:['Track research milestones and funding deadlines','Manage multiple student thesis projects','Schedule paper submission timelines'], tip:'Link task dependencies so research phases automatically unlock' },
  { emoji:'🏠', title:'Home Managers',   sub:'Family & household coordination',  items:['Create recurring chore schedules','Plan grocery lists linked to meal plans','Manage family events and appointments'], tip:'Share family boards so everyone knows their responsibilities' },
  { emoji:'💼', title:'Employees',       sub:'Project & workflow management',    items:['Organize work tasks by project and priority','Track deadlines and report to managers','Log time with the Pomodoro integration'], tip:'Use the Pomodoro timer to maintain focus during deep work sessions' },
  { emoji:'🏢', title:'Business Owners', sub:'Team & resource management',       items:['Assign and monitor team-wide tasks','Track project progress with analytics','Review productivity reports and KPIs'], tip:'Weekly analytics reviews help identify team bottlenecks early' },
]

export default function UsesInDashboard() {
  return (
    <div>
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
        className="rounded-2xl text-center py-12 mb-6"
        style={{ background:'linear-gradient(135deg,rgba(99,102,241,0.12),rgba(6,182,212,0.08))', border:'1px solid var(--border)' }}>
        <div className="text-4xl mb-3">🎯</div>
        <h2 className="text-2xl font-bold mb-2" style={{ color:'var(--text)' }}>How Trackify Helps You</h2>
        <p className="max-w-md mx-auto text-sm" style={{ color:'var(--text2)' }}>
          Explore tailored productivity features for every role and lifestyle
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4">
        {ROLES.map((r,i) => (
          <motion.div key={r.title} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
            className="card overflow-hidden">
            <div className="flex items-center gap-3 p-4" style={{ borderBottom:'1px solid var(--border)' }}>
              <span className="text-3xl">{r.emoji}</span>
              <div>
                <div className="font-semibold text-sm" style={{ color:'var(--text)' }}>{r.title}</div>
                <div className="text-xs" style={{ color:'var(--text3)' }}>{r.sub}</div>
              </div>
            </div>
            <div className="p-4">
              <ul className="space-y-2 mb-3">
                {r.items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-xs pb-2" style={{ color:'var(--text2)', borderBottom:'1px solid var(--border)' }}>
                    <span style={{ color:'var(--primary)', fontWeight:700, flexShrink:0 }}>→</span>{item}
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
    </div>
  )
}
