import { useQuery } from '@apollo/client'
import PropTypes from 'prop-types'

import { ALL_BOOKS, ME } from '../queries'
import { onError, onCompleted } from '../utils'
import Loading from './Loading'

const RecommendSection = ({ show, setError }) => {
  const meResult = useQuery(ME, {
    onError: (error) => onError(error, setError),
    onCompleted: () => onCompleted(meResult.data.me, setError),
    skip: !show,
  })

  const booksResult = useQuery(ALL_BOOKS, {
    onError: (error) => onError(error, setError),
    onCompleted: () => onCompleted(booksResult.data.allBooks, setError),
    skip: !show,
  })

  if (meResult.loading || booksResult.loading) return <Loading />

  if (
    !show ||
    !meResult.data ||
    !meResult.data.me ||
    !booksResult.data ||
    !booksResult.data.allBooks
  )
    return null

  const me = meResult.data.me
  const books = booksResult.data.allBooks

  const selectedBooks = books.filter((b) => b.genres.includes(me.favoriteGenre))

  return (
    <div>
      <h2>Recommendations</h2>
      Books in your favourite genre <b>{me.favoriteGenre}</b>
      {selectedBooks.length > 0 ? (
        <table>
          <tbody>
            <tr>
              <th></th>
              <th>author</th>
              <th>published</th>
            </tr>
            {selectedBooks.map((b) => (
              <tr key={b.title}>
                <td>{b.title}</td>
                <td>{b.author.name}</td>
                <td>{b.published}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{"No books in this genre available. Why don't you add one?"}</p>
      )}
    </div>
  )
}

RecommendSection.propTypes = {
  show: PropTypes.bool.isRequired,
  setError: PropTypes.func.isRequired,
}

export default RecommendSection
