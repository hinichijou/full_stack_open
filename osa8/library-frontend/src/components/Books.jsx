import PropTypes from 'prop-types'
import { useQuery } from '@apollo/client'

import { ALL_BOOKS } from '../queries'
import { onError, onCompleted } from '../utils'
import Loading from './Loading'

const Books = ({ show, setError }) => {
  const result = useQuery(ALL_BOOKS, {
    onError: (error) => onError(error, setError),
    onCompleted: () => onCompleted(result.data.allBooks, setError),
    skip: !show,
  })

  if (result.loading) return <Loading />

  if (!show || !result.data || !result.data.allBooks) return null

  const books = result.data.allBooks

  return (
    <div>
      <h2>books</h2>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.title}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

Books.propTypes = {
  show: PropTypes.bool.isRequired,
  setError: PropTypes.func.isRequired,
}

export default Books
