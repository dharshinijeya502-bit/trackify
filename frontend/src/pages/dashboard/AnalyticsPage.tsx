import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useAppSelector } from '../../hooks/redux'
import StatCard from '../../components/common/StatCard'

const CATEGORY_DATA = [
  { name:'Work',     value:40, color:'#6366F1' },
  { name:'Personal', value:20, color:'#06B6D4' },
  { name:'Learning', value:30, color:'#10B981' },
  { name:'Health',   value:10, color:'#F59E0B' },
]

const WEEKLY_DATA = [
  { day:'Mon', score:60 },
  { day:'Tue', score:80 },
  { day:'Wed', score:55 },
  { day:'Thu', score:90 },
  { day:'Fri', score:70 },
  { day:'Sat', score:40 },
  { day:'Sun', score:20 },
]

const MONTHLY_DATA = [
  { m:'Jan', v:70 }, { m:'Feb', v:60 }, { m:'Mar', v:75 }, { m:'Apr', v:55 },
  { m:'May', v:85 }, { m:'Jun', v:66 }, { m:'Jul', v:0 }, { m:'Aug', v:0 },
  { m:'Sep', v:0 }, { m:'Oct', v:0 }, { m:'Nov', v:0 }, { m:'Dec', v:0 },
]

export default function AnalyticsPage() {
  const { items: tasks } = useAppSelector(s => s.tasks)
  const completed = tasks.filter(t=>t.status==='completed').length
  const completionRate = tasks.length ? Math.round((completed / tasks.length) * 100) : 0

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold" style={{ color:'var(--text)' }}>Analytics</h2>
        <p className="text-sm mt-1" style={{ color:'var(--text2)' }}>Insights into your productivity patterns</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Completion Rate" value={`${completionRate}%`} icon="📈" badge="▲ 12%" badgeColor="var(--success)" delay={0} />
        <StatCard label="Focus Hours"     value="24h" icon="⏱️" badge="▲ 5%"  badgeColor="var(--success)" delay={0.05} />
        <StatCard label="Day Streak"      value="7"   icon="🏆" badge="→ 0%"  badgeColor="var(--warning)" delay={0.1} />
        <StatCard label="Productivity"    value="76%" icon="⚡" badge="▲ 8%"  badgeColor="var(--success)" delay={0.15} />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Donut */}
        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-4" style={{ color:'var(--text)' }}>Task Completion by Category</h3>
          <div className="flex items-center gap-6">
            <div style={{ width:140, height:140 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={CATEGORY_DATA} dataKey="value" nameKey="name" innerRadius={42} outerRadius={62} paddingAngle={2}>
                    {CATEGORY_DATA.map(c => <Cell key={c.name} fill={c.color} stroke="none" />)}
                  </Pie>
                  <Tooltip contentStyle={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:8, fontSize:12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2.5">
              {CATEGORY_DATA.map(c => (
                <div key={c.name} className="flex items-center gap-2 text-sm">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background:c.color }} />
                  <span className="flex-1" style={{ color:'var(--text2)' }}>{c.name}</span>
                  <span className="font-semibold" style={{ color:'var(--text)' }}>{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly bar */}
        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-4" style={{ color:'var(--text)' }}>Weekly Performance</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={WEEKLY_DATA} layout="vertical" margin={{ left:10 }}>
              <XAxis type="number" domain={[0,100]} hide />
              <YAxis type="category" dataKey="day" width={40} tick={{ fill:'var(--text2)', fontSize:12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:8, fontSize:12 }} />
              <Bar dataKey="score" radius={[0,4,4,0]} barSize={10}>
                {WEEKLY_DATA.map((d,i) => (
                  <Cell key={i} fill={d.score>=80?'#10B981':d.score>=55?'#6366F1':d.score>=40?'#F59E0B':'#64748B'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly trend */}
      <div className="card p-5">
        <h3 className="font-semibold text-sm mb-4" style={{ color:'var(--text)' }}>Monthly Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={MONTHLY_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="m" tick={{ fill:'var(--text3)', fontSize:11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip contentStyle={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:8, fontSize:12 }} />
            <Bar dataKey="v" radius={[4,4,0,0]}>
              {MONTHLY_DATA.map((d,i) => (
                <Cell key={i} fill={d.v===0 ? 'var(--border)' : i===5 ? '#06B6D4' : '#6366F1'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
