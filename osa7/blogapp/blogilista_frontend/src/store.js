import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit'

import notificationReducer from './reducers/notificationReducer'
import blogReducer, {
  appendBlog,
  like,
  removeBlog,
} from './reducers/blogReducer'
import blogFormReducer from './reducers/blogFormReducer'
import { setSuccessNotification } from './hooks'

// Create the middleware instance and methods (should be in a separate file from store)
const listenerMiddleware = createListenerMiddleware()

listenerMiddleware.startListening({
  actionCreator: appendBlog,
  effect: async (action, listenerApi) =>
    listenerApi.dispatch(
      setSuccessNotification(
        `A new blog ${action.payload.title} by ${action.payload.author} added`,
      ),
    ),
})

listenerMiddleware.startListening({
  actionCreator: like,
  effect: async (action, listenerApi) =>
    listenerApi.dispatch(
      setSuccessNotification(
        `Successfully liked the blog: ${action.payload.title} by ${action.payload.author}`,
      ),
    ),
})

listenerMiddleware.startListening({
  actionCreator: removeBlog,
  effect: async (action, listenerApi) =>
    listenerApi.dispatch(
      setSuccessNotification(
        `Successfully removed the blog: ${action.payload.title} by ${action.payload.author}`,
      ),
    ),
})

const store = configureStore({
  reducer: {
    notification: notificationReducer,
    blog: blogReducer,
    blogForm: blogFormReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
})

export default store
