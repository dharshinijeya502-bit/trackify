import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Notification {
  id: string
  type: 'deadline' | 'mention' | 'completed' | 'assigned'
  title: string
  body: string
  read: boolean
  time: string
}

const SEED: Notification[] = [
  { id:'n1', type:'deadline',  title:'Task overdue: Q4 Report',              body:'Was due June 15',              read:false, time:'2h ago' },
  { id:'n2', type:'mention',   title:'Sarah mentioned you in Design Review',  body:'Check the comment thread',     read:false, time:'4h ago' },
  { id:'n3', type:'completed', title:'Auth Module marked complete',           body:'Nice work!',                   read:true,  time:'Yesterday' },
  { id:'n4', type:'deadline',  title:'Deadline tomorrow: User Testing',       body:'June 14 at 5:00 PM',           read:true,  time:'Yesterday' },
]

const notifSlice = createSlice({
  name: 'notif',
  initialState: { items: SEED },
  reducers: {
    markRead(state, action: PayloadAction<string>) {
      const n = state.items.find(x => x.id === action.payload)
      if (n) n.read = true
    },
    markAllRead(state) { state.items.forEach(n => n.read = true) },
    addNotif(state, action: PayloadAction<Notification>) { state.items.unshift(action.payload) },
    removeNotif(state, action: PayloadAction<string>) {
      state.items = state.items.filter(x => x.id !== action.payload)
    },
  }
})

export const { markRead, markAllRead, addNotif, removeNotif } = notifSlice.actions
export default notifSlice.reducer
