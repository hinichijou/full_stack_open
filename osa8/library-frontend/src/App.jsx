import { useState } from 'react'
import { useSubscription } from '@apollo/client'

import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import Notify from './components/Notify'
import LoginForm from './components/LoginForm'
import LogoutButton from './components/LogoutButton'
import Recommend from './components/RecommendSection'
import { ALL_BOOKS, BOOK_ADDED } from './queries'
import { updateCache } from './utils'

const App = () => {
  const [page, setPage] = useState('authors')
  const [token, setToken] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const notify = (message) => {
    setErrorMessage(message)
    setTimeout(() => {
      setErrorMessage(null)
    }, 10000)
  }

  //8.25
  useSubscription(BOOK_ADDED, {
    onData: ({ data, client }) => {
      const addedBook = data.data.bookAdded
      notify(`${addedBook.title} added`)
      window.alert(`${addedBook.title} added`)
      updateCache(
        client.cache,
        { query: ALL_BOOKS },
        'allBooks',
        'id',
        addedBook,
        (a) => a.some((a) => addedBook.genres.includes(a))
      )
    },
  })

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>
        <button onClick={token ? () => setPage('add') : () => setPage('login')}>
          {token ? 'add book' : 'login'}
        </button>
        {token ? (
          <button onClick={() => setPage('recommend')}>recommend</button>
        ) : null}
        {token ? <LogoutButton setToken={setToken} setPage={setPage} /> : null}
      </div>

      <Notify errorMessage={errorMessage} />

      <Authors show={page === 'authors'} setError={notify} token={token} />

      <Books show={page === 'books'} setError={notify} />

      <NewBook show={page === 'add'} setError={notify} setPage={setPage} />

      <Recommend show={page === 'recommend'} setError={notify} />

      <LoginForm
        show={page === 'login'}
        setError={notify}
        setToken={setToken}
        setPage={setPage}
      />
    </div>
  )
}

export default App
