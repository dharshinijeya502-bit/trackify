import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import TaskModal from '../tasks/TaskModal'
import FocusMode from '../common/FocusMode'
import PomodoroWidget from '../common/PomodoroWidget'
import { useAppSelector } from '../../hooks/redux'

export default function DashboardLayout() {
  const { sidebarOpen, taskModalOpen, focusMode, pomodoroVisible } = useAppSelector(s => s.ui)

  return (
    <div className="flex min-h-screen" style={{ background:'var(--bg)' }}>
      <Sidebar />

      <div
        className="flex flex-col flex-1 transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? 240 : 0 }}
      >
        <Topbar />

        <main className="flex-1 p-6" style={{ background:'var(--bg3)' }}>
          {pomodoroVisible && <PomodoroWidget />}
          <Outlet />
        </main>
      </div>

      {taskModalOpen && <TaskModal />}
      {focusMode    && <FocusMode />}
    </div>
  )
}
