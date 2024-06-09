import { useApolloClient } from '@apollo/client'
import PropTypes from 'prop-types'

const LogoutButton = ({ setToken, setPage }) => {
  const client = useApolloClient()

  const logout = () => {
    setToken(null)
    localStorage.clear()
    client.resetStore()
    setPage('authors')
  }

  return <button onClick={logout}>logout</button>
}

LogoutButton.propTypes = {
  setToken: PropTypes.func.isRequired,
  setPage: PropTypes.func.isRequired,
}

export default LogoutButton
