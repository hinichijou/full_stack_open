const filterType = 'SET_FILTER'

const filterReducer = (state = '', action) => {
  console.log('ACTION: ', action)
  switch (action.type) {
    case filterType:
      return action.payload
    default:
      return state
  }
}

export const filterChange = filter => {
  return {
    type: filterType,
    payload: filter,
  }
}

export default filterReducer