import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { setTheme, type Theme } from '../../store/slices/uiSlice'

const THEMES: { id: Theme; label: string; icon: string }[] = [
  { id:'dark',  label:'Dark',  icon:'🌙' },
  { id:'light', label:'Light', icon:'☀️' },
  { id:'eye',   label:'Eye',   icon:'👁️' },
]

export default function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const dispatch = useAppDispatch()
  const { theme } = useAppSelector(s => s.ui)

  return (
    <div className="flex rounded-lg p-0.5 gap-0.5" style={{ background:'var(--bg3)', border:'1px solid var(--border)' }}>
      {THEMES.map(t => (
        <button
          key={t.id}
          onClick={() => dispatch(setTheme(t.id))}
          title={t.label}
          className="flex items-center gap-1 rounded-md transition-all duration-200"
          style={{
            padding: compact ? '4px 8px' : '5px 12px',
            fontSize: compact ? 12 : 13,
            background: theme === t.id ? 'var(--primary)' : 'transparent',
            color: theme === t.id ? '#fff' : 'var(--text2)',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {t.icon}
          {!compact && <span>{t.label}</span>}
        </button>
      ))}
    </div>
  )
}
