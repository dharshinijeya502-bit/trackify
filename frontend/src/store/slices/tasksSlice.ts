import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../../utils/api'

export type Priority = 'low' | 'medium' | 'high' | 'critical'
export type Status   = 'pending' | 'in-progress' | 'completed' | 'cancelled'

export interface Subtask { id: string; title: string; done: boolean }

export interface Task {
  _id: string
  title: string
  description: string
  category: string
  priority: Priority
  status: Status
  dueDate: string
  tags: string[]
  subtasks: Subtask[]
  recurring: boolean
  createdAt: string
  updatedAt: string
}

interface TasksState {
  items:   Task[]
  loading: boolean
  error:   string | null
  filter:  { status: string; priority: string; search: string }
}

// Seed data so the app looks populated on first load
const SEED: Task[] = [
  { _id:'1', title:'Q4 Report Draft',         description:'Quarterly business report',           category:'Work',     priority:'high',     status:'in-progress', dueDate:'2025-06-15', tags:['report'],   subtasks:[{id:'s1',title:'Gather data',done:true},{id:'s2',title:'Write summary',done:false}], recurring:false, createdAt:'2025-06-01T00:00:00Z', updatedAt:'2025-06-01T00:00:00Z' },
  { _id:'2', title:'Design System Update',    description:'Refresh component library',           category:'Work',     priority:'medium',   status:'in-progress', dueDate:'2025-06-20', tags:['design'],   subtasks:[], recurring:false, createdAt:'2025-06-02T00:00:00Z', updatedAt:'2025-06-02T00:00:00Z' },
  { _id:'3', title:'User Testing Session',    description:'Conduct usability tests with users',  category:'Research', priority:'critical', status:'pending',     dueDate:'2025-06-14', tags:['research'], subtasks:[], recurring:false, createdAt:'2025-06-03T00:00:00Z', updatedAt:'2025-06-03T00:00:00Z' },
  { _id:'4', title:'Write API Documentation', description:'Document all REST endpoints',         category:'Work',     priority:'low',      status:'pending',     dueDate:'2025-06-25', tags:['backend','docs'], subtasks:[], recurring:false, createdAt:'2025-06-04T00:00:00Z', updatedAt:'2025-06-04T00:00:00Z' },
  { _id:'5', title:'Auth Module',             description:'JWT auth implementation',             category:'Work',     priority:'high',     status:'completed',   dueDate:'2025-06-10', tags:[],            subtasks:[], recurring:false, createdAt:'2025-06-05T00:00:00Z', updatedAt:'2025-06-05T00:00:00Z' },
  { _id:'6', title:'Database Schema Design',  description:'MongoDB schemas for all models',      category:'Work',     priority:'medium',   status:'completed',   dueDate:'2025-06-08', tags:[],            subtasks:[], recurring:false, createdAt:'2025-06-06T00:00:00Z', updatedAt:'2025-06-06T00:00:00Z' },
  { _id:'7', title:'Setup CI/CD Pipeline',    description:'GitHub Actions workflow',             category:'DevOps',   priority:'low',      status:'pending',     dueDate:'2025-06-28', tags:['devops'],   subtasks:[], recurring:false, createdAt:'2025-06-07T00:00:00Z', updatedAt:'2025-06-07T00:00:00Z' },
  { _id:'8', title:'User Onboarding Flow',    description:'Multi-step onboarding wizard',        category:'UX',       priority:'high',     status:'pending',     dueDate:'2025-07-02', tags:['UX'],       subtasks:[], recurring:false, createdAt:'2025-06-08T00:00:00Z', updatedAt:'2025-06-08T00:00:00Z' },
]

const initialState: TasksState = {
  items:   SEED,
  loading: false,
  error:   null,
  filter:  { status: 'all', priority: 'all', search: '' },
}

export const fetchTasksThunk = createAsyncThunk('tasks/fetchAll', async (_, { rejectWithValue }) => {
  try { const { data } = await api.get('/tasks'); return data }
  catch { return rejectWithValue('Could not load tasks') }
})

export const createTaskThunk = createAsyncThunk('tasks/create', async (payload: Partial<Task>, { rejectWithValue }) => {
  try { const { data } = await api.post('/tasks', payload); return data }
  catch { return rejectWithValue('Could not create task') }
})

export const updateTaskThunk = createAsyncThunk('tasks/update', async ({ id, payload }: { id: string; payload: Partial<Task> }, { rejectWithValue }) => {
  try { const { data } = await api.put(`/tasks/${id}`, payload); return data }
  catch { return rejectWithValue('Could not update task') }
})

export const deleteTaskThunk = createAsyncThunk('tasks/delete', async (id: string, { rejectWithValue }) => {
  try { await api.delete(`/tasks/${id}`); return id }
  catch { return rejectWithValue('Could not delete task') }
})

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTaskLocal(state, action: PayloadAction<Task>) { state.items.unshift(action.payload) },
    updateTaskLocal(state, action: PayloadAction<{ id: string; changes: Partial<Task> }>) {
      const t = state.items.find(x => x._id === action.payload.id)
      if (t) Object.assign(t, action.payload.changes)
    },
    deleteTaskLocal(state, action: PayloadAction<string>) {
      state.items = state.items.filter(x => x._id !== action.payload)
    },
    toggleTaskDone(state, action: PayloadAction<string>) {
      const t = state.items.find(x => x._id === action.payload)
      if (t) t.status = t.status === 'completed' ? 'pending' : 'completed'
    },
    setFilter(state, action: PayloadAction<Partial<TasksState['filter']>>) {
      Object.assign(state.filter, action.payload)
    },
    reorderTasks(state, action: PayloadAction<Task[]>) { state.items = action.payload },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTasksThunk.pending,   s => { s.loading = true })
      .addCase(fetchTasksThunk.fulfilled, (s, a) => { s.loading = false; if (a.payload?.length) s.items = a.payload })
      .addCase(fetchTasksThunk.rejected,  s => { s.loading = false }) // keep seed on error
      .addCase(createTaskThunk.fulfilled, (s, a) => { s.items.unshift(a.payload) })
      .addCase(updateTaskThunk.fulfilled, (s, a) => { const i = s.items.findIndex(x => x._id === a.payload._id); if (i > -1) s.items[i] = a.payload })
      .addCase(deleteTaskThunk.fulfilled, (s, a) => { s.items = s.items.filter(x => x._id !== a.payload) })
  }
})

export const { addTaskLocal, updateTaskLocal, deleteTaskLocal, toggleTaskDone, setFilter, reorderTasks } = tasksSlice.actions
export default tasksSlice.reducer
