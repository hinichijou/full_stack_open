import PropTypes from 'prop-types'
import { useQuery } from '@apollo/client'

import { ALL_AUTHORS } from '../queries'
import { onError, onCompleted } from '../utils'
import Loading from './Loading'
import AuthorBirth from './AuthorBirth'

const Authors = ({ show, setError, token }) => {
  const result = useQuery(ALL_AUTHORS, {
    onError: (error) => onError(error, setError),
    onCompleted: () => onCompleted(result.data.allAuthors, setError),
    skip: !show,
  })

  if (result.loading) return <Loading />

  if (!show || !result.data || !result.data.allAuthors) return null

  const authors = result.data.allAuthors

  return (
    <div>
      <h2>authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map((a) => (
            <tr key={a.name}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {token ? <AuthorBirth setError={setError} authors={authors} /> : null}
    </div>
  )
}

Authors.propTypes = {
  show: PropTypes.bool.isRequired,
  setError: PropTypes.func.isRequired,
  token: PropTypes.string,
}

export default Authors
