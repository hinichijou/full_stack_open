import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit'

import anecdoteReducer, { appendAnecdote, vote } from './reducers/anecdoteReducer'
import filterReducer from './reducers/filterReducer'
import notificationReducer, { setNotification } from './reducers/notificationReducer'

// Create the middleware instance and methods (should be in a separate file from store)
const listenerMiddleware = createListenerMiddleware()

listenerMiddleware.startListening({
  actionCreator: appendAnecdote,
  effect: async (action, listenerApi) => listenerApi.dispatch(setNotification(`Created anecdote: ${action.payload.content}`, 5))
})

listenerMiddleware.startListening({
  actionCreator: vote,
  effect: async (action, listenerApi) => listenerApi.dispatch(setNotification(`You voted: ${action.payload.content}`, 2))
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