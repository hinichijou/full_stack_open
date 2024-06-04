import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  addBlogInProgress: false,
  likeInProgress: false,
  removeInProgress: false,
}

const inProgressSlice = createSlice({
  name: 'inProgress',
  initialState: initialState,
  reducers: {
    setAddBlogInProgress(state, action) {
      state.addBlogInProgress = action.payload
    },
    setLikeBlogInProgress(state, action) {
      state.likeInProgress = action.payload
    },
    setRemoveBlogInProgress(state, action) {
      state.removeInProgress = action.payload
    },
  },
})

export const {
  setAddBlogInProgress,
  setLikeBlogInProgress,
  setRemoveBlogInProgress,
} = inProgressSlice.actions

export default inProgressSlice.reducer
