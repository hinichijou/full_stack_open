import axios from 'axios'

const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const createNew = async (content) => {
  //In an actual server implementation it would be better to leave the initialization of the votes value to the backend/database
  const object = { content, votes: 0 }
  const response = await axios.post(baseUrl, object)
  return response.data
}

const vote = async (votedAnecdote) => {
  //In an actual server implementation just an empty call from client and server adds +1
  const response = await axios.put(`${baseUrl}/${votedAnecdote.id}`, votedAnecdote)
  return response.data
}

export default {
  getAll,
  createNew,
  vote
}