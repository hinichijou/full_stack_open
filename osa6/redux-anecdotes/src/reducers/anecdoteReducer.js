const anecdotesAtStart = [
  'If it hurts, do it more often',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
]

const voteType = 'VOTE'
const createType = 'CREATE'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = (anecdote) => {
  return {
    content: anecdote,
    id: getId(),
    votes: 0
  }
}

const setAnecdotesWithSort = (anecdotes) => {
  //Sort mutatoiva, tässä tapauksessa ok. Kopioiva versio -> toSorted
  return anecdotes.sort((a, b) => a.votes - b.votes).reverse()
  //console.log(blogs)
}

const initialState = setAnecdotesWithSort(anecdotesAtStart.map(asObject))

const reducer = (state = initialState, action) => {
  console.log('state now: ', state)
  console.log('action', action)

  switch(action.type) {
    case createType:
      //concat should be ok as new anecdote should always start with 0 votes
      return state.concat(action.payload)
    case voteType:
      const id = action.payload.id
      const anecdoteToChange = state.find(n => n.id === id)
      const changedAnecdote = { 
        ...anecdoteToChange, 
        votes: anecdoteToChange.votes + 1 
      }
      const newAnecdotes = state.map(anecdote =>
        anecdote.id !== id ? anecdote : changedAnecdote
      )
      return setAnecdotesWithSort(newAnecdotes)
    default:
      return state
  }
}

export const createAnecdote = (content) => {
  return {
    type: createType,
    payload: {
      content,
      votes: 0,
      id: getId()
    }
  }
}

export const vote = (id) => {
  console.log('vote', id)
  return {
    type: voteType,
    payload: { id }
  }
}

export default reducer