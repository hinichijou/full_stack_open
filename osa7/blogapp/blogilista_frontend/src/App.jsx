import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route } from 'react-router-dom'
import { Container } from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

import { initializeBlogs } from './reducers/blogReducer'
import { initializeUser } from './reducers/userReducer'
import Header from './components/Header'
import Notification from './components/Notification'
import BlogSection from './components/BlogSection'
import LoginSection from './components/LoginSection'
import UsersSection from './components/UsersSection'
import TopBar from './components/TopBar'
import User from './components/User'
import Blog from './components/Blog'

const theme = createTheme({
  typography: {
    h1: { fontSize: 60 },
    h2: { fontSize: 48 },
    h3: { fontSize: 34 },
    h4: { fontSize: 24 },
    h5: { fontSize: 20 },
  },
})

const App = () => {
  const dispatch = useDispatch()

  //The dispatch function reference will be stable as long as the same store instance is being passed to the <Provider>. Normally, that store instance never changes in an application.
  //However, the React hooks lint rules do not know that dispatch should be stable, and will warn that the dispatch variable should be added to dependency arrays for useEffect and useCallback. The simplest solution is to do just that
  useEffect(() => {
    dispatch(initializeBlogs())
    dispatch(initializeUser())
  }, [dispatch])

  const user = useSelector((state) => state.user)

  const renderMainHeader = () => {
    if (user) {
      return (
        <>
          <TopBar />
          <Header text={'Blogs'} level={'h1'} />
        </>
      )
    }

    return <Header text={'Log in to application'} level={'h1'} />
  }

  const renderContent = () => {
    if (user) {
      return (
        <>
          <Routes>
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="/users/:id" element={<User />} />
            <Route path="/users" element={<UsersSection />} />
            <Route path="/" element={<BlogSection />} />
          </Routes>
        </>
      )
    }
    return <LoginSection />
  }

  return (
    <Container>
      <CssBaseline />
      <ThemeProvider theme={theme}>
        <div>
          {renderMainHeader()}
          <Notification />
          {renderContent()}
        </div>
      </ThemeProvider>
    </Container>
  )
}

export default App
