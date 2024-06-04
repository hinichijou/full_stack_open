import { createSlice } from '@reduxjs/toolkit'

import { createBlog } from '../reducers/blogReducer'
import { setAddBlogInProgress } from '../reducers/inProgressReducer'
import { setErrorNotification } from '../hooks'

const initialState = {
  title: '',
  author: '',
  url: '',
  addBlogInProgress: false,
  visible: false,
}

const blogFormSlice = createSlice({
  name: 'blogForm',
  initialState: initialState,
  reducers: {
    setForm(state, action) {
      state[action.payload.name] = action.payload.content
    },
    setFormVisibility(state, action) {
      state.visible = action.payload
    },
    clearForm() {
      return initialState
    },
  },
})

export const { setForm, setFormVisibility, clearForm } = blogFormSlice.actions

export const setFormField = (name, content) => {
  return (dispatch) => {
    console.log(`Set form: ${name} content to ${content}`)

    const form = { name: name, content: content }

    dispatch(setForm(form))
  }
}

export const sendBlogForm = (event) => {
  return async (dispatch, getState) => {
    event.preventDefault()

    const state = getState()

    if (state.inProgress.addBlogInProgress) return

    const formState = state.blogForm

    //Seems useless to send to backend if we know required data is missing
    if (!formState.title || !formState.author || !formState.url) {
      dispatch(
        setErrorNotification(
          'Please set a title, author and an url for the blog',
        ),
      )
      return
    }

    const blogObject = {
      title: formState.title,
      author: formState.author,
      url: formState.url,
    }

    dispatch(setAddBlogInProgress(true))

    const timeoutId = setTimeout(() => {
      dispatch(setAddBlogInProgress(false))
    }, 5000)

    dispatch(setFormVisibility(false))
    dispatch(clearForm())

    await dispatch(createBlog(blogObject))

    dispatch(setAddBlogInProgress(false))
    clearTimeout(timeoutId)
  }
}

export default blogFormSlice.reducer
