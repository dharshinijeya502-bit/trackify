import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../../utils/api'

export interface User {
  _id: string
  name: string
  email: string
  role: string
  avatar?: string
  createdAt: string
}

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
}

const saved = localStorage.getItem('trk_token')
const savedUser = localStorage.getItem('trk_user')

const initialState: AuthState = {
  token:   saved   || null,
  user:    savedUser ? JSON.parse(savedUser) : null,
  loading: false,
  error:   null,
}

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (creds: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/login', creds)
      return data
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message || 'Login failed')
    }
  }
)

export const registerThunk = createAsyncThunk(
  'auth/register',
  async (payload: { name: string; email: string; password: string; role: string }, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/auth/register', payload)
      return data
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message || 'Registration failed')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user  = null
      state.token = null
      localStorage.removeItem('trk_token')
      localStorage.removeItem('trk_user')
    },
    setRole(state, action: PayloadAction<string>) {
      if (state.user) state.user.role = action.payload
    },
    // Dev shortcut: instantly "log in" without a server
    devLogin(state) {
      const mockUser: User = { _id: '1', name: 'John Doe', email: 'john@trackify.app', role: 'Employee', createdAt: new Date().toISOString() }
      state.user  = mockUser
      state.token = 'dev-token'
      localStorage.setItem('trk_token', 'dev-token')
      localStorage.setItem('trk_user', JSON.stringify(mockUser))
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending,    s => { s.loading = true; s.error = null })
      .addCase(loginThunk.fulfilled,  (s, a) => {
        s.loading = false
        s.token   = a.payload.token
        s.user    = a.payload.user
        localStorage.setItem('trk_token', a.payload.token)
        localStorage.setItem('trk_user',  JSON.stringify(a.payload.user))
      })
      .addCase(loginThunk.rejected,   (s, a) => { s.loading = false; s.error = a.payload as string })
      .addCase(registerThunk.pending,   s => { s.loading = true; s.error = null })
      .addCase(registerThunk.fulfilled, (s, a) => {
        s.loading = false
        s.token   = a.payload.token
        s.user    = a.payload.user
        localStorage.setItem('trk_token', a.payload.token)
        localStorage.setItem('trk_user',  JSON.stringify(a.payload.user))
      })
      .addCase(registerThunk.rejected,  (s, a) => { s.loading = false; s.error = a.payload as string })
  }
})

export const { logout, setRole, devLogin } = authSlice.actions
export default authSlice.reducer
