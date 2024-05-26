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

export const setNotification = (message, timeSeconds) => {
  return async (dispatch, getState) => {
    console.log(`Show notification: ${message} for ${timeSeconds} seconds`)

    dispatch(showNotification(message))
    clearTimeout(getState().notification.timeoutId)

    const newTimeoutId = setTimeout(() => {
      dispatch(clearNotification())
    }, timeSeconds * 1000)

    dispatch(setTimeoutId(newTimeoutId))
  }
}

export default notificationSlice.reducer