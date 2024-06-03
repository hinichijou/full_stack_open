import { createSlice } from '@reduxjs/toolkit'

const initialState = { message: null, class: null, timeoutId: null }

const notificationSlice = createSlice({
  name: 'notification',
  initialState: initialState,
  reducers: {
    showNotification(state, action) {
      state.message = action.payload.message
      state.class = action.payload.type
    },
    setTimeoutId(state, action) {
      state.timeoutId = action.payload
    },
    clearNotification() {
      return initialState
    },
  },
})

export const { showNotification, setTimeoutId, clearNotification } =
  notificationSlice.actions

export const setNotification = (message, type, timeSeconds) => {
  return (dispatch, getState) => {
    console.log(
      `Show notification: ${message}, of type ${type} for ${timeSeconds} seconds`,
    )

    dispatch(showNotification({ message, type }))
    clearTimeout(getState().notification.timeoutId)

    const newTimeoutId = setTimeout(() => {
      dispatch(clearNotification())
    }, timeSeconds * 1000)

    dispatch(setTimeoutId(newTimeoutId))
  }
}

export default notificationSlice.reducer
