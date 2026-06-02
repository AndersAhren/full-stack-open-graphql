import React, { useState } from 'react'
import { useApolloClient, useSubscription } from '@apollo/client/react'

import Authors from './components/Authors'
import Books from './components/Books'
import NewBook from './components/NewBook'
import LoginForm from './components/LoginForm'
import Notify from './components/Notify'
import Recommendations from './components/Recommendations'
import { BOOK_ADDED } from './queries'

const App = () => {
  const [page, setPage] = useState('authors')
  const [token, setToken] = useState(
    localStorage.getItem('library-user-token')
  )
  const [errorMessage, setErrorMessage] = useState(null)

  const client = useApolloClient()

  const notify = message => {
    setErrorMessage(message)

    setTimeout(() => {
      setErrorMessage(null)
    }, 10000)
  }

  useSubscription(BOOK_ADDED, {
    onData: ({ data }) => {
      const addedBook = data.data.bookAdded

      window.alert(`New book added: ${addedBook.title}`)

      client.refetchQueries({
        include: 'active',
      })
    },
    onError: error => {
      console.log('subscription error', error)
    },
  })

  const logout = () => {
    setToken(null)
    localStorage.clear()
    client.resetStore()
    setPage('authors')
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage('authors')}>authors</button>
        <button onClick={() => setPage('books')}>books</button>

        {token ? (
          <>
            <button onClick={() => setPage('add')}>add book</button>
            <button onClick={() => setPage('recommend')}>recommend</button>
            <button onClick={logout}>logout</button>
          </>
        ) : (
          <button onClick={() => setPage('login')}>login</button>
        )}
      </div>

      <Notify errorMessage={errorMessage} />

      <Authors
        show={page === 'authors'}
        token={token}
        setError={notify}
      />

      <Books show={page === 'books'} />

      <NewBook
        show={page === 'add'}
        setError={notify}
        setPage={setPage}
      />

      <Recommendations show={page === 'recommend'} />

      {page === 'login' && (
        <LoginForm setToken={setToken} setError={notify} />
      )}
    </div>
  )
}

export default App