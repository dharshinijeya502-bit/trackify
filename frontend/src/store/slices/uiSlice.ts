import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Theme = 'dark' | 'light' | 'eye'

interface UIState {
  theme:          Theme
  sidebarOpen:    boolean
  taskModalOpen:  boolean
  editingTaskId:  string | null
  focusMode:      boolean
  pomodoroVisible:boolean
  searchQuery:    string
  notifOpen:      boolean
  profileOpen:    boolean
}

const savedTheme = (localStorage.getItem('trk_theme') as Theme) || 'dark'

const initialState: UIState = {
  theme:          savedTheme,
  sidebarOpen:    true,
  taskModalOpen:  false,
  editingTaskId:  null,
  focusMode:      false,
  pomodoroVisible:false,
  searchQuery:    '',
  notifOpen:      false,
  profileOpen:    false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload
      localStorage.setItem('trk_theme', action.payload)
    },
    toggleSidebar(state)  { state.sidebarOpen = !state.sidebarOpen },
    openTaskModal(state, action: PayloadAction<string | null>) {
      state.taskModalOpen = true
      state.editingTaskId = action.payload
    },
    closeTaskModal(state) { state.taskModalOpen = false; state.editingTaskId = null },
    toggleFocusMode(state){ state.focusMode = !state.focusMode },
    togglePomodoro(state) { state.pomodoroVisible = !state.pomodoroVisible },
    setSearchQuery(state, action: PayloadAction<string>) { state.searchQuery = action.payload },
    toggleNotif(state)    { state.notifOpen = !state.notifOpen; state.profileOpen = false },
    toggleProfile(state)  { state.profileOpen = !state.profileOpen; state.notifOpen = false },
    closeAllPanels(state) { state.notifOpen = false; state.profileOpen = false },
  }
})

export const {
  setTheme, toggleSidebar, openTaskModal, closeTaskModal,
  toggleFocusMode, togglePomodoro, setSearchQuery,
  toggleNotif, toggleProfile, closeAllPanels,
} = uiSlice.actions
export default uiSlice.reducer
