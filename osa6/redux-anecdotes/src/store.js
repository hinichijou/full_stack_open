import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit'

import anecdoteReducer, { createAnecdote, vote } from './reducers/anecdoteReducer'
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

    clearTimeout(listenerApi.getState().notification.timeoutId)

    const newTimeoutId = setTimeout(() => {
      listenerApi.dispatch(clearNotification())
    }, 5000)

    listenerApi.dispatch(setTimeoutId(newTimeoutId))
  }
})

listenerMiddleware.startListening({
  actionCreator: createAnecdote,
  effect: async (action, listenerApi) => listenerApi.dispatch(showNotification(`Created anecdote: ${action.payload.content}`))
})

listenerMiddleware.startListening({
  actionCreator: vote,
  effect: async (action, listenerApi) => {
    const content = listenerApi.getState().anecdotes.find(n => n.id === action.payload).content
    const message = `You voted: ${content}`
    listenerApi.dispatch(showNotification(message))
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