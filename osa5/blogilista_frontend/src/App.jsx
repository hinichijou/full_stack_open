import { useState, useEffect, useRef, createContext } from 'react'
const MessageContext = createContext(null);
import config from '../utils/config'
import loginService from './services/login'
import blogService from './services/blogs'
import Input from './components/Input'
import Header from './components/Header'
import Notification from './components/Notification'
import BlogSection from './components/BlogSection'
import Togglable from './components/Togglable'

const LoginSection = ({ handleLogin, username, handleNameChange, password, handlePasswordChange }) => {
  return <div>
    <form onSubmit={handleLogin}>
      <Input header={"username"} type={"text"} value={username} name={"Username"} handleChange={handleNameChange} />
      <Input header={"password"} type={"password"} value={password} name={"Password"} handleChange={handlePasswordChange} />
      <button type="submit">login</button>
    </form>
  </div>
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [errorState, setErrorMessage] = useState({ message:null, msgTimeoutId:null})
  const [successState, setSuccessMessage] = useState({ message:null, msgTimeoutId:null})
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

  const blogFormRef = useRef()
  const blogFormToggleRef = useRef()

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem(config.local_userdata_key)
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
        username, password,
      })

      window.localStorage.setItem(
        config.local_userdata_key, JSON.stringify(user)
      )

      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      showSuccessMessage(`Login successful. Welcome ${user.name}`)
    } catch (exception) {
      showErrorMessage('wrong username or password')
    }
  }

  const showSuccessMessage = (message) => {
    showMessage(setSuccessMessage, message, successState.msgTimeoutId)
  }

  const showErrorMessage = (message) => {
    showMessage(setErrorMessage, message, errorState.msgTimeoutId)
  }

  const showMessage = (setState, message, timeoutId) => {
    //console.log(timeoutId)
    clearTimeout(timeoutId)

    const newTimeoutId = setTimeout(() => {
      setState({ message:null, msgTimeoutId:null })
    }, 5000)

    setState(
      { 
        message:message, 
        msgTimeoutId:newTimeoutId
      }
    )
  }

  const getHandleMethod = (setState) => {
    return (event) => {
      //console.log(event.target.value)
      setState(event.target.value)
    }
  }

  const logout = () => {
    window.localStorage.removeItem(config.local_userdata_key)
    setUser(null)
    blogFormRef.current.emptyBlogFields()

    showMessage(setSuccessMessage, `logout successful`, successState.msgTimeoutId)
  }
  
  const addBlog = async (blogObject) => {
    blogFormToggleRef.current.toggleVisibility()
    const returnedBlog = await blogService.create(blogObject)
    setBlogs(blogs.concat(returnedBlog))

    return returnedBlog
  }

  const renderMainHeader = () => {
    if (user)
      return <Header text={"Blogs"} level={"h1"} />
    
    return <Header text={"Log in to application"} level={"h1"} />
  }

  const renderContent = () => {
    // if (user) {
    //   return <Togglable buttonLabel='create new blog' ref={blogFormToggleRef}>
    //     <BlogSection name={user.name} handleLogout={logout} createBlog={addBlog} blogs={blogs} />
    //   </Togglable>
    // }

    return <LoginSection handleLogin={handleLogin} username={username} handleNameChange={getHandleMethod(setUsername)} password={password} handlePasswordChange={getHandleMethod(setPassword)} />
  }

  return (
    <div>
      {renderMainHeader()}
      <MessageContext.Provider value={{ showSuccessMessage: showSuccessMessage, showErrorMessage: showErrorMessage }}>
        <Notification message={successState.message} classname={"success"} />
        <Notification message={errorState.message} classname={"error"} />
        {renderContent()}
      </MessageContext.Provider>
    </div>
  )
}

export default App