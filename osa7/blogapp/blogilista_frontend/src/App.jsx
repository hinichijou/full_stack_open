import { useState, useEffect, useRef, createContext } from 'react'
import { useDispatch } from 'react-redux'

export const UserContext = createContext(null)
import config from './utils/config'
import functions from './utils/functions'
import { useNotification } from './hooks'
import loginService from './services/login'
import blogService from './services/blogs'
import { initializeBlogs } from './reducers/blogReducer'
import Input from './components/Input'
import Header from './components/Header'
import Notification from './components/Notification'
import BlogSection from './components/BlogSection'

const LoginSection = ({
  handleLogin,
  username,
  handleNameChange,
  password,
  handlePasswordChange,
}) => {
  return (
    <div>
      <form onSubmit={handleLogin}>
        <Input
          header={'username'}
          type={'text'}
          value={username}
          name={'Username'}
          handleChange={handleNameChange}
        />
        <Input
          header={'password'}
          type={'password'}
          value={password}
          name={'Password'}
          handleChange={handlePasswordChange}
        />
        <button type="submit">login</button>
      </form>
    </div>
  )
}

const App = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const { successNotification, errorNotification } = useNotification()

  const dispatch = useDispatch()
  const blogSectionRef = useRef()

  //The dispatch function reference will be stable as long as the same store instance is being passed to the <Provider>. Normally, that store instance never changes in an application.
  //However, the React hooks lint rules do not know that dispatch should be stable, and will warn that the dispatch variable should be added to dependency arrays for useEffect and useCallback. The simplest solution is to do just that
  useEffect(() => {
    dispatch(initializeBlogs())
  }, [dispatch])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem(
      config.local_userdata_key,
    )
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({
        username,
        password,
      })

      window.localStorage.setItem(
        config.local_userdata_key,
        JSON.stringify(user),
      )

      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      successNotification(`Login successful. Welcome ${user.name}`)
    } catch (exception) {
      errorNotification('wrong username or password')
    }
  }

  const logout = () => {
    window.localStorage.removeItem(config.local_userdata_key)
    setUser(null)
    blogSectionRef.current.emptyBlogFields()
    successNotification('logout successful')
  }

  const renderMainHeader = () => {
    if (user) return <Header text={'Blogs'} level={'h1'} />

    return <Header text={'Log in to application'} level={'h1'} />
  }

  const renderContent = () => {
    if (user) {
      return (
        <UserContext.Provider value={{ user: user }}>
          <BlogSection
            name={user.name}
            handleLogout={logout}
            ref={blogSectionRef}
          />
        </UserContext.Provider>
      )
    }

    return (
      <LoginSection
        handleLogin={handleLogin}
        username={username}
        handleNameChange={functions.getHandleMethod(setUsername)}
        password={password}
        handlePasswordChange={functions.getHandleMethod(setPassword)}
      />
    )
  }

  return (
    <div>
      {renderMainHeader()}
      <Notification />
      {renderContent()}
    </div>
  )
}

export default App
