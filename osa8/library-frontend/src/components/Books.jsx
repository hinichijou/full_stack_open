import { useState } from 'react'
import PropTypes from 'prop-types'
import { useQuery } from '@apollo/client'
import Select from 'react-select'

import { ALL_BOOKS } from '../queries'
import { onError, onCompleted } from '../utils'
import Loading from './Loading'

const Books = ({ show, setError }) => {
  const [selectedGenre, setGenre] = useState([])
  const result = useQuery(ALL_BOOKS, {
    onError: (error) => onError(error, setError),
    onCompleted: () => onCompleted(result.data.allBooks, setError),
    skip: !show,
  })

  if (result.loading) return <Loading />

  if (!show || !result.data || !result.data.allBooks) return null

  const books = result.data.allBooks

  const getGenres = () => {
    let genres = []
    books.forEach((book) => genres.push(...book.genres))
    return [...new Set(genres)].map((g) => ({ value: g, label: g }))
  }

  const genreOptions = getGenres()

  const getGenresHeader = () => {
    if (selectedGenre.length === 0) return <h3>in all genres</h3>

    if (selectedGenre.length === 1) return <h3>in genre {selectedGenre[0]}</h3>

    return <h3>in genres {selectedGenre.join(', ')}</h3>
  }

  const selectedBooks =
    selectedGenre.length === 0
      ? books
      : books.filter((b) => b.genres.some((g) => selectedGenre.includes(g)))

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
          {selectedBooks.map((b) => (
            <tr key={b.title}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Select
        placeholder="Choose a genre"
        onChange={(g) => setGenre(g.map((g) => g.value))}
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
