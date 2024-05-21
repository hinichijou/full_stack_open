import { createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const setAnecdotesWithSort = (anecdotes) => {
  //Sort mutatoiva, tässä tapauksessa ok. Kopioiva versio -> toSorted
  return anecdotes.sort((a, b) => a.votes - b.votes).reverse()
  //console.log(blogs)
}

const anecdoteSlice = createSlice({
  name: 'anecdote',
  initialState: [],
  reducers: {
    vote(state, action) {
      const id = action.payload
      const anecdoteToChange = state.find(n => n.id === id)
      const changedAnecdote = { 
        ...anecdoteToChange, 
        votes: anecdoteToChange.votes + 1 
      }
      const newAnecdotes = state.map(anecdote =>
        anecdote.id !== id ? anecdote : changedAnecdote
      )
      return setAnecdotesWithSort(newAnecdotes)
    },
    appendAnecdote(state, action) {
      state.push(action.payload)
    },
    setAnecdotes(state, action) {
      return action.payload
    }
  },
})

export const { vote, appendAnecdote, setAnecdotes } = anecdoteSlice.actions

export const initializeAnecdotes = () => {
  return async dispatch => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

export const createAnecdote = content => {
  return async dispatch => {
    const newAnecdote = await anecdoteService.createNew(content)
    dispatch(appendAnecdote(newAnecdote))
  }
}

export default anecdoteSlice.reducer