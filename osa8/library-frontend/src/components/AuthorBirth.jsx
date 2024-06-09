import { useState } from 'react'
import PropTypes from 'prop-types'
import { useMutation } from '@apollo/client'
import Select from 'react-select'

import { ALL_AUTHORS, EDIT_DATE_OF_BIRTH } from '../queries'
import { onError, onCompleted, checkIfStringEmpty } from '../utils'
import Loading from './Loading'

const AuthorBirth = ({ setError, authors }) => {
  const [name, setName] = useState('')
  const [born, setBorn] = useState('')
  const [updateDOB, result] = useMutation(EDIT_DATE_OF_BIRTH, {
    refetchQueries: [{ query: ALL_AUTHORS }],
    onError: (error) => onError(error, setError),
    onCompleted: (data) =>
      onCompleted(data.editAuthor, setError, 'Author not found from database'),
  })

  if (result.loading) return <Loading />

  const updateAuthor = async (event) => {
    event.preventDefault()

    if (checkIfStringEmpty(name) || checkIfStringEmpty(born)) {
      setError('Please set a name and a birthyear')
      return
    }

    updateDOB({
      variables: { name, setBornTo: parseInt(born) },
    })

    setName('')
    setBorn('')
  }

  return (
    <>
      <h3>Set birthyear</h3>
      <Select
        defaultValue={name}
        onChange={(c) => setName(c.value)}
        options={authors.map((a) => ({ value: a.name, label: a.name }))}
      />
      <div>
        born
        <input
          type="number"
          value={born}
          onChange={({ target }) => setBorn(target.value)}
        />
      </div>
      <button onClick={updateAuthor} type="button">
        update author
      </button>
    </>
  )
}

AuthorBirth.propTypes = {
  setError: PropTypes.func.isRequired,
  authors: PropTypes.array.isRequired,
}

export default AuthorBirth
