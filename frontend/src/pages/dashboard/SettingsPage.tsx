import { useState } from 'react'
import { Palette, User, Bell, Lock, Download } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { setTheme, type Theme } from '../../store/slices/uiSlice'
import Toggle from '../../components/common/Toggle'
import { getInitials } from '../../utils/helpers'
import toast from 'react-hot-toast'

const SECTIONS = [
  { id:'appearance', label:'Appearance',    icon:Palette },
  { id:'profile',    label:'Profile',       icon:User },
  { id:'notif',      label:'Notifications', icon:Bell },
  { id:'security',   label:'Security',      icon:Lock },
  { id:'export',     label:'Export',        icon:Download },
]

const THEME_CARDS: { id: Theme; label: string; preview: string }[] = [
  { id:'dark',  label:'🌙 Dark Mode',      preview:'linear-gradient(135deg,#0F172A,#1E293B)' },
  { id:'light', label:'☀️ Light Mode',     preview:'linear-gradient(135deg,#F8FAFC,#FFFFFF)' },
  { id:'eye',   label:'👁️ Eye Protection', preview:'linear-gradient(135deg,#1a1f10,#232a15)' },
]

export default function SettingsPage() {
  const dispatch = useAppDispatch()
  const { theme } = useAppSelector(s => s.ui)
  const { user }  = useAppSelector(s => s.auth)
  const [active, setActive] = useState('appearance')

  const [toggles, setToggles] = useState({
    compact:false, showScore:true, animations:true,
    email:true, push:true, deadline:true, mentions:true, completion:false, digest:true,
    twoFA:false, loginAlerts:true,
  })
  const t = (k: keyof typeof toggles) => setToggles(s => ({ ...s, [k]: !s[k] }))

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold" style={{ color:'var(--text)' }}>Settings</h2>
        <p className="text-sm mt-1" style={{ color:'var(--text2)' }}>Customize your Trackify experience</p>
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns:'220px 1fr' }}>
        {/* Nav */}
        <div className="card p-3 h-fit">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className="nav-link w-full text-left" style={{ background: active===s.id ? 'rgba(99,102,241,0.15)' : '', color: active===s.id ? 'var(--primary)' : 'var(--text2)', fontWeight: active===s.id ? 500 : 400 }}>
              <s.icon size={15} /> {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="card p-6">
          {active === 'appearance' && (
            <>
              <section className="mb-8">
                <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Theme</h3>
                <p className="text-sm mb-4" style={{ color:'var(--text2)' }}>Choose your preferred visual experience</p>
                <div className="grid grid-cols-3 gap-3">
                  {THEME_CARDS.map(c => (
                    <div key={c.id} onClick={() => dispatch(setTheme(c.id))}
                      className="rounded-xl p-3.5 text-center cursor-pointer transition-all"
                      style={{
                        border: `2px solid ${theme===c.id ? 'var(--primary)' : 'var(--border)'}`,
                        background: theme===c.id ? 'rgba(99,102,241,0.05)' : 'var(--bg3)',
                      }}>
                      <div className="h-12 rounded-lg mb-2" style={{ background:c.preview, border:'1px solid var(--border)' }} />
                      <div className="text-xs font-medium" style={{ color:'var(--text)' }}>{c.label}</div>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Display Preferences</h3>
                <p className="text-sm mb-2" style={{ color:'var(--text2)' }}>Customize how information is shown</p>
                {[
                  { key:'compact',    title:'Compact Mode',             desc:'Reduce spacing to show more content' },
                  { key:'showScore',  title:'Show Productivity Score',  desc:'Display score in dashboard' },
                  { key:'animations', title:'Animations',               desc:'Enable smooth transitions' },
                ].map(row => (
                  <div key={row.key} className="flex items-center justify-between py-3.5" style={{ borderBottom:'1px solid var(--border)' }}>
                    <div>
                      <h4 className="text-sm font-medium" style={{ color:'var(--text)' }}>{row.title}</h4>
                      <p className="text-xs" style={{ color:'var(--text3)' }}>{row.desc}</p>
                    </div>
                    <Toggle value={toggles[row.key as keyof typeof toggles]} onChange={() => t(row.key as keyof typeof toggles)} />
                  </div>
                ))}
              </section>
            </>
          )}

          {active === 'profile' && (
            <>
              <section className="mb-8">
                <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Profile Information</h3>
                <p className="text-sm mb-4" style={{ color:'var(--text2)' }}>Update your personal details</p>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl"
                    style={{ background:'linear-gradient(135deg,var(--primary),var(--accent))' }}>
                    {user ? getInitials(user.name) : 'JD'}
                  </div>
                  <button className="btn-ghost text-sm">Change Photo</button>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div><label className="label">First Name</label><input className="input" defaultValue={user?.name?.split(' ')[0] || 'John'} /></div>
                  <div><label className="label">Last Name</label><input className="input" defaultValue={user?.name?.split(' ')[1] || 'Doe'} /></div>
                </div>
                <div className="mb-3"><label className="label">Email</label><input className="input" type="email" defaultValue={user?.email || 'john@trackify.app'} /></div>
                <div className="mb-4">
                  <label className="label">Role</label>
                  <select className="input" defaultValue={user?.role || 'Employee'}>
                    {['Employee','Student','Teacher','Professor','Home Manager','Business Owner','Other'].map(r=><option key={r}>{r}</option>)}
                  </select>
                </div>
                <button onClick={() => toast.success('Profile saved!')} className="btn-primary text-sm">Save Changes</button>
              </section>
              <section>
                <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Change Password</h3>
                <p className="text-sm mb-4" style={{ color:'var(--text2)' }}>Keep your account secure</p>
                <div className="space-y-3 mb-4">
                  <div><label className="label">Current Password</label><input className="input" type="password" placeholder="••••••••" /></div>
                  <div><label className="label">New Password</label><input className="input" type="password" placeholder="Min. 8 characters" /></div>
                  <div><label className="label">Confirm New Password</label><input className="input" type="password" placeholder="Repeat new password" /></div>
                </div>
                <button onClick={() => toast.success('Password updated!')} className="btn-primary text-sm">Update Password</button>
              </section>
            </>
          )}

          {active === 'notif' && (
            <section>
              <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Notification Preferences</h3>
              <p className="text-sm mb-2" style={{ color:'var(--text2)' }}>Control what notifications you receive</p>
              {[
                { key:'email',      title:'Email Notifications', desc:'Receive task updates via email' },
                { key:'push',       title:'Push Notifications',  desc:'Browser notifications' },
                { key:'deadline',   title:'Deadline Reminders',  desc:'Alert 24h before due date' },
                { key:'mentions',   title:'Team Mentions',       desc:'When someone mentions you' },
                { key:'completion', title:'Task Completion',     desc:'Notify when team tasks complete' },
                { key:'digest',     title:'Weekly Digest',       desc:'Summary every Monday morning' },
              ].map(row => (
                <div key={row.key} className="flex items-center justify-between py-3.5" style={{ borderBottom:'1px solid var(--border)' }}>
                  <div>
                    <h4 className="text-sm font-medium" style={{ color:'var(--text)' }}>{row.title}</h4>
                    <p className="text-xs" style={{ color:'var(--text3)' }}>{row.desc}</p>
                  </div>
                  <Toggle value={toggles[row.key as keyof typeof toggles]} onChange={() => t(row.key as keyof typeof toggles)} />
                </div>
              ))}
            </section>
          )}

          {active === 'security' && (
            <section>
              <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Security Settings</h3>
              <p className="text-sm mb-2" style={{ color:'var(--text2)' }}>Manage account security</p>
              <div className="flex items-center justify-between py-3.5" style={{ borderBottom:'1px solid var(--border)' }}>
                <div><h4 className="text-sm font-medium" style={{ color:'var(--text)' }}>Two-Factor Authentication</h4><p className="text-xs" style={{ color:'var(--text3)' }}>Extra security for your account</p></div>
                <Toggle value={toggles.twoFA} onChange={() => t('twoFA')} />
              </div>
              <div className="flex items-center justify-between py-3.5" style={{ borderBottom:'1px solid var(--border)' }}>
                <div><h4 className="text-sm font-medium" style={{ color:'var(--text)' }}>Login Alerts</h4><p className="text-xs" style={{ color:'var(--text3)' }}>Email on new device login</p></div>
                <Toggle value={toggles.loginAlerts} onChange={() => t('loginAlerts')} />
              </div>
              <div className="flex items-center justify-between py-3.5">
                <div><h4 className="text-sm font-medium" style={{ color:'var(--text)' }}>Active Sessions</h4><p className="text-xs" style={{ color:'var(--text3)' }}>2 active sessions</p></div>
                <button onClick={() => toast.success('All sessions revoked')} className="btn-ghost text-xs" style={{ color:'var(--danger)', borderColor:'var(--danger)' }}>Revoke All</button>
              </div>
            </section>
          )}

          {active === 'export' && (
            <section>
              <h3 className="font-semibold mb-1" style={{ color:'var(--text)' }}>Export & Import</h3>
              <p className="text-sm mb-4" style={{ color:'var(--text2)' }}>Backup or migrate your data</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label:'📄 Export to PDF',    msg:'PDF export started' },
                  { label:'📊 Export to CSV',    msg:'CSV export started' },
                  { label:'📥 Import CSV',       msg:'Choose a CSV file to import' },
                  { label:'🔗 Sync to Calendar', msg:'Calendar sync enabled' },
                ].map(b => (
                  <button key={b.label} onClick={() => toast.success(b.msg)} className="btn-ghost py-3.5 justify-center text-sm">{b.label}</button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
