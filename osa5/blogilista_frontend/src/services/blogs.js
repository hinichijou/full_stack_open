import axios from 'axios'
const baseUrl = '/api/blogs'

let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
}

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const create = async newObject => {
  const config = {
    headers: { Authorization: token },
  }
  const response = await axios.post(baseUrl, newObject, config)
  return response.data
}

//5.8: Currently only used for like but the backend functionality makes it possible to modify the blog data
const modify = async modify => {
  //Will probably be required if the modification function is implemented in frontend
  // const config = {
  //   headers: { Authorization: token },
  // }
  const response = await axios.put(`${baseUrl}/${modify.id}`, modify)
  return response.data
}

export default { getAll, setToken, create, modify }