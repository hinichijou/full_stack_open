import { createSlice } from '@reduxjs/toolkit'

import blogService from '../services/blogs'
import {
  setLikeBlogInProgress,
  setRemoveBlogInProgress,
  setCommentBlogInProgress,
} from '../reducers/inProgressReducer'
import { setErrorNotification } from '../hooks'

const setBlogsWithSort = (blogs) => {
  //Sort mutatoiva, tässä tapauksessa ok. Kopioiva versio -> toSorted
  return blogs.sort((a, b) => a.likes - b.likes).reverse()
}

const blogSlice = createSlice({
  name: 'blog',
  initialState: [],
  reducers: {
    updateBlog(state, action) {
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
    addComment(state, action) {
      state.map((blog) =>
        blog.id !== action.payload.id
          ? blog
          : blog.comments.push(action.payload.comment),
      )
    },
  },
})

export const { updateBlog, appendBlog, removeBlog, setBlogs, addComment } =
  blogSlice.actions

export const initializeBlogs = () => {
  return async (dispatch) => {
    try {
      const blogs = await blogService.getAll()
      dispatch(setBlogs(blogs))
    } catch (error) {
      console.log(error.message)
      dispatch(setErrorNotification(error.message))
    }
  }
}

export const createBlog = (content) => {
  return async (dispatch) => {
    try {
      const newBlog = await blogService.create(content)
      dispatch(appendBlog(newBlog))
    } catch (error) {
      console.log(error.message)
      dispatch(setErrorNotification(error.message))
    }
  }
}

export const deleteBlog = (blogToDelete) => {
  return async (dispatch, getState) => {
    if (
      getState().inProgress.removeInProgress ||
      !window.confirm(
        `Remove blog ${blogToDelete.title} by ${blogToDelete.author}?`,
      )
    )
      return

    dispatch(setRemoveBlogInProgress(true))

    const timeoutId = setTimeout(() => {
      dispatch(setRemoveBlogInProgress(false))
    }, 5000)

    try {
      await blogService.deleteBlog(blogToDelete)
      dispatch(removeBlog(blogToDelete))
    } catch (error) {
      console.log(error.message)
      dispatch(setErrorNotification(error.message))
    }

    dispatch(setRemoveBlogInProgress(false))
    clearTimeout(timeoutId)
  }
}

export const likeBlog = (blogToChange) => {
  return async (dispatch, getState) => {
    if (getState().inProgress.likeInProgress) return

    dispatch(setLikeBlogInProgress(true))

    const timeoutId = setTimeout(() => {
      dispatch(setLikeBlogInProgress(false))
    }, 5000)

    const changedBlog = {
      ...blogToChange,
      likes: blogToChange.likes + 1,
    }

    try {
      const likedBlog = await blogService.modify(changedBlog)
      dispatch(updateBlog(likedBlog))
    } catch (error) {
      console.log(error.message)
      dispatch(setErrorNotification(error.message))
    }

    dispatch(setLikeBlogInProgress(false))
    clearTimeout(timeoutId)
  }
}

export const commentBlog = (blogId, comment) => {
  return async (dispatch, getState) => {
    if (getState().inProgress.commentInProgress) return

    dispatch(setCommentBlogInProgress(true))

    const timeoutId = setTimeout(() => {
      dispatch(setCommentBlogInProgress(false))
    }, 5000)

    try {
      await blogService.commentBlog(blogId, comment)
      dispatch(addComment({ id: blogId, comment }))
    } catch (error) {
      const errorMessage = error.response.data.error
        ? error.response.data.error
        : error.message
      dispatch(setErrorNotification(errorMessage))
    }

    dispatch(setCommentBlogInProgress(false))
    clearTimeout(timeoutId)
  }
}

export default blogSlice.reducer
