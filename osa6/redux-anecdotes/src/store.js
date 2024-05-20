import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit'

import anecdoteReducer from './reducers/anecdoteReducer'
import filterReducer from './reducers/filterReducer'
import notificationReducer, { showNotification, setTimeoutId, clearNotification } from './reducers/notificationReducer'

// Create the middleware instance and methods (should be in a separate file from store)
const listenerMiddleware = createListenerMiddleware()

// Add one or more listener entries that look for specific actions.
// They may contain any sync or async logic, similar to thunks.
listenerMiddleware.startListening({
  actionCreator: showNotification,
  effect: async (action, listenerApi) => {
    // Run whatever additional side-effect-y logic you want here
    console.log('Show notification: ', action.payload)

    // Can cancel other running instances
    listenerApi.cancelActiveListeners()

    clearTimeout(listenerApi.getState().timeoutId)

    const newTimeoutId = setTimeout(() => {
      listenerApi.dispatch(clearNotification())
    }, 5000)

    listenerApi.dispatch(setTimeoutId(newTimeoutId))
  }
})

const store = configureStore({
  reducer: {
    anecdotes: anecdoteReducer,
    filter: filterReducer,
    notification: notificationReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
})

export default store