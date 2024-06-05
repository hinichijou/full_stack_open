import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit'

import loginReducer from './reducers/loginReducer'
import userReducer, { clearUser } from './reducers/userReducer'
import notificationReducer from './reducers/notificationReducer'
import blogReducer, {
  appendBlog,
  updateBlog,
  removeBlog,
  addComment,
} from './reducers/blogReducer'
import blogFormReducer from './reducers/blogFormReducer'
import inProgressReducer from './reducers/inProgressReducer'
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
  actionCreator: updateBlog,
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

listenerMiddleware.startListening({
  actionCreator: clearUser,
  effect: async (action, listenerApi) =>
    listenerApi.dispatch(setSuccessNotification('logout successful')),
})

listenerMiddleware.startListening({
  actionCreator: addComment,
  effect: async (action, listenerApi) =>
    listenerApi.dispatch(
      setSuccessNotification(
        `Successfully added comment: ${action.payload.comment} `,
      ),
    ),
})

const store = configureStore({
  reducer: {
    login: loginReducer,
    user: userReducer,
    notification: notificationReducer,
    blog: blogReducer,
    blogForm: blogFormReducer,
    inProgress: inProgressReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
})

export default store
