import { motion } from 'framer-motion'

interface StatCardProps {
  label:   string
  value:   string | number
  icon:    string
  badge?:  string
  badgeColor?: string
  delay?:  number
}

export default function StatCard({ label, value, icon, badge, badgeColor = 'var(--primary)', delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity:0, y:16 }}
      animate={{ opacity:1, y:0 }}
      transition={{ delay, duration:0.3 }}
      className="stat-card"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background:'rgba(99,102,241,0.1)' }}>
          {icon}
        </div>
        {badge && (
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background:`${badgeColor}18`, color:badgeColor }}>
            {badge}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold mb-1" style={{ color:'var(--text)' }}>{value}</p>
      <p className="text-xs" style={{ color:'var(--text2)' }}>{label}</p>
    </motion.div>
  )
}
