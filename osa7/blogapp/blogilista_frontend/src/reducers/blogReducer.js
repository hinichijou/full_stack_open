import { createSlice } from '@reduxjs/toolkit'

import blogService from '../services/blogs'
import { setErrorNotification } from '../hooks'

const setBlogsWithSort = (blogs) => {
  //Sort mutatoiva, tässä tapauksessa ok. Kopioiva versio -> toSorted
  return blogs.sort((a, b) => a.likes - b.likes).reverse()
}

const blogSlice = createSlice({
  name: 'blog',
  initialState: [],
  reducers: {
    like(state, action) {
      const newBlogs = state.map((blog) =>
        blog.id !== action.payload.id ? blog : action.payload,
      )
      return setBlogsWithSort(newBlogs)
    },
    appendBlog(state, action) {
      state.push(action.payload)
    },
    removeBlog(state, action) {
      return setBlogsWithSort(state.filter((b) => b.id !== action.payload.id))
    },
    setBlogs(state, action) {
      return setBlogsWithSort(action.payload)
    },
  },
})

export const { like, appendBlog, removeBlog, setBlogs } = blogSlice.actions

export const initializeBlogs = () => {
  return async (dispatch) => {
    await blogService
      .getAll()
      .then((blogs) => dispatch(setBlogs(blogs)))
      .catch((error) => {
        console.log(error.message)
        dispatch(setErrorNotification(error.message))
      })
  }
}

export const createBlog = (content) => {
  return async (dispatch) => {
    await blogService
      .create(content)
      .then((newBlog) => dispatch(appendBlog(newBlog)))
      .catch((error) => {
        console.log(error.message)
        dispatch(setErrorNotification(error.message))
      })
  }
}

export const deleteBlog = (blogToDelete) => {
  return async (dispatch) => {
    await blogService
      .deleteBlog(blogToDelete)
      .then(() => dispatch(removeBlog(blogToDelete)))
      .catch((error) => {
        console.log(error.message)
        dispatch(setErrorNotification(error.message))
      })
  }
}

export const likeBlog = (blogToChange) => {
  return async (dispatch) => {
    const changedBlog = {
      ...blogToChange,
      likes: blogToChange.likes + 1,
    }

    await blogService
      .modify(changedBlog)
      .then((likedBlog) => dispatch(like(likedBlog)))
      .catch((error) => {
        console.log(error.message)
        dispatch(setErrorNotification(error.message))
      })
  }
}

export default blogSlice.reducer
