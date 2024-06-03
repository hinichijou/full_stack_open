import { useState, useEffect, useRef, createContext } from 'react'

export const BlogContext = createContext(null)
export const UserContext = createContext(null)
import config from './utils/config'
import functions from './utils/functions'
import { useNotification } from './hooks'
import loginService from './services/login'
import blogService from './services/blogs'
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
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const { successNotification, errorNotification } = useNotification()

  const blogSectionRef = useRef()

  const setBlogsWithSort = (blogs) => {
    //Sort mutatoiva, tässä tapauksessa ok. Kopioiva versio -> toSorted
    blogs.sort((a, b) => a.likes - b.likes).reverse()
    //console.log(blogs)

    setBlogs(blogs)
  }

  useEffect(() => {
    blogService
      .getAll()
      .then((blogs) => setBlogsWithSort(blogs))
      .catch((error) => {
        console.log(error.message)
        errorNotification(error.message)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  const showMessage = (setState, message, timeoutId) => {
    //console.log(timeoutId)
    clearTimeout(timeoutId)

    const newTimeoutId = setTimeout(() => {
      setState({ message: null, msgTimeoutId: null })
    }, 5000)

    setState({
      message: message,
      msgTimeoutId: newTimeoutId,
    })
  }

  const logout = () => {
    window.localStorage.removeItem(config.local_userdata_key)
    setUser(null)
    blogSectionRef.current.emptyBlogFields()
    successNotification('logout successful')
  }

  const addBlog = async (blogObject) => {
    blogSectionRef.current.toggleVisibility()
    const returnedBlog = await blogService.create(blogObject)
    setBlogsWithSort(blogs.concat(returnedBlog))

    return returnedBlog
  }

  const modifyBlog = async (blogObject) => {
    const returnedBlog = await blogService.modify(blogObject)
    setBlogsWithSort(
      blogs.map((blog) => (blog.id !== returnedBlog.id ? blog : returnedBlog)),
    )

    return returnedBlog
  }

  const deleteBlog = async (blogObject) => {
    const status = await blogService.deleteBlog(blogObject)
    if (status === 204)
      setBlogsWithSort(blogs.filter((b) => b.id !== blogObject.id))

    return status
  }

  const renderMainHeader = () => {
    if (user) return <Header text={'Blogs'} level={'h1'} />

    return <Header text={'Log in to application'} level={'h1'} />
  }

  const renderContent = () => {
    if (user) {
      return (
        <UserContext.Provider value={{ user: user }}>
          <BlogContext.Provider
            value={{
              modifyBlog: modifyBlog,
              deleteBlog: deleteBlog,
              blogs: blogs,
            }}
          >
            <BlogSection
              name={user.name}
              handleLogout={logout}
              createBlog={addBlog}
              ref={blogSectionRef}
            />
          </BlogContext.Provider>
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
