import { useState } from 'react'
import PropTypes from 'prop-types'
import { useQuery, useApolloClient } from '@apollo/client'
import Select from 'react-select'

import { ALL_BOOKS, BOOKS_OF_GENRE } from '../queries'
import { onError, onCompleted } from '../utils'
import Loading from './Loading'

const Books = ({ show, setError }) => {
  const client = useApolloClient()
  const [selectedGenre, setGenre] = useState([])
  const useGenreQuery = selectedGenre.length > 0
  const result = useQuery(useGenreQuery ? BOOKS_OF_GENRE : ALL_BOOKS, {
    onError: (error) => onError(error, setError),
    variables: useGenreQuery ? { genres: selectedGenre } : null,
    onCompleted: () => onCompleted(result.data.allBooks, setError),
    skip: !show,
    //8.22: I think we basically always have to fetch in this case if we want to be up to date with server with other possible clients. It wasn't really specified how this should be done
    //If it was enough that it updates based on local client changes it probably would have worked already because of refetchqueries, or could just update the cache with the new added book
    fetchPolicy: 'network-only',
  })

  if (result.loading) return <Loading />

  if (!show || !result.data || !result.data.allBooks) return null

  const books = result.data.allBooks

  const getGenres = () => {
    let genres = []
    // Fetch the genre selection from cache if querying for books in a genre. Possibly not the greatest solution but should work for this purpose.
    // Own query for genres only would probably make sense but if the client fetches all the book data anyway it is kind of pointless in this application.
    const allBooks = useGenreQuery
      ? client.readQuery({ query: ALL_BOOKS }).allBooks
      : books
    allBooks.forEach((book) => genres.push(...book.genres))
    return [...new Set(genres)].map((g) => ({ value: g, label: g }))
  }

  const genreOptions = getGenres()

  const getGenresHeader = () => {
    if (selectedGenre.length === 0) return <h3>in all genres</h3>

    if (selectedGenre.length === 1) return <h3>in genre {selectedGenre[0]}</h3>

    return <h3>in genres {selectedGenre.join(', ')}</h3>
  }

  return (
    <div>
      <h2>books</h2>
      {getGenresHeader()}
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((b) => (
            <tr key={b.title}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Select
        defaultValue={selectedGenre.map((g) => ({ value: g, label: g }))}
        placeholder="Choose a genre"
        onChange={(g) => {
          console.log(g)
          setGenre(g.map((g) => g.value))
        }}
        isMulti
        name="genres"
        options={genreOptions}
        className="basic-multi-select"
        classNamePrefix="select"
      />
    </div>
  )
}

Books.propTypes = {
  show: PropTypes.bool.isRequired,
  setError: PropTypes.func.isRequired,
}

export default Books
