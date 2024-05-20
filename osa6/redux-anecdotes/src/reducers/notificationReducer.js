import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: { message: null, timeoutId: null },
  reducers: {
    showNotification(state, action) {
      state.message = action.payload
    },
    setTimeoutId(state, action) {
      state.timeoutId = action.payload
    },
    clearNotification(state) {
      return { message: null, timeoutId: null }
    }
  },
})

export const { showNotification, setTimeoutId, clearNotification } = notificationSlice.actions
export default notificationSlice.reducer