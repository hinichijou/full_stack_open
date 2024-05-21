import { createSlice } from '@reduxjs/toolkit'

const setAnecdotesWithSort = (anecdotes) => {
  //Sort mutatoiva, tässä tapauksessa ok. Kopioiva versio -> toSorted
  return anecdotes.sort((a, b) => a.votes - b.votes).reverse()
  //console.log(blogs)
}

const anecdoteSlice = createSlice({
  name: 'anecdote',
  initialState: [],
  reducers: {
    createAnecdote(state, action) {
      state.push(action.payload)
    },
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
    setAnecdotes(state, action) {
      return action.payload
    }
  },
})

export const { createAnecdote, vote, setAnecdotes } = anecdoteSlice.actions
export default anecdoteSlice.reducer