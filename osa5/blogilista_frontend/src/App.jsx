import { useState, useEffect } from 'react'
import config from '../utils/config'
import Blog from './components/Blog'
import loginService from './services/login'
import blogService from './services/blogs'

const Header = ({ text, level }) => {
  const Level = level
  return (
    <Level>{text}</Level>
  )
}

const Span = ({text, minWidth}) => <span style={{display:"inline-block", minWidth: minWidth}}>{text}</span>

const Button = ({ type, text }) => (
  <button type={type}>
    {text}
  </button>
)

const TextWithButton = ({ tag, text, buttonType, buttonText, handleClick }) => {
  const Tag = tag
  return <>
    <Tag style={{ display: "inline-block", minWidth: 200 }}>{text}</Tag>
    <button type={buttonType} onClick={handleClick} >
      {buttonText}
    </button>
  </>
  }

const Input = ({ header, type, value, name, handleChange }) =>
  <div>
    <Span text={header} minWidth={50} />
    <input
      type={type}
      value={value}
      name={name}
      onChange={handleChange}
    />
  </div>

const Notification = ({ message, classname }) => {
  if (message === null) {
    return null
  }

  return (
    <div className={classname}>
      {message}
    </div>
  )
}

const LoginSection = ({ handleLogin, username, handleNameChange, password, handlePasswordChange }) => {
  return <div>
    <form onSubmit={handleLogin}>
      <Input header={"username"} type={"text"} value={username} name={"Username"} handleChange={handleNameChange} />
      <Input header={"password"} type={"password"} value={password} name={"Password"} handleChange={handlePasswordChange} />
      <button type="submit">login</button>
    </form>
  </div>
}

const BlogSection = (props) => {
  return <>
    <LoggedinSection {...props.loggedInSectionProps} />
    <BlogForm {...props.blogFormSectionProps}/>
    <BlogsSection {...props.blogsSectionProps} />
  </>
}

const LoggedinSection = ({name, handleLogout}) => {
  return <>
    <TextWithButton tag={"p"} text={`${name} logged in`} buttonType={"button"} buttonText={"logout"} handleClick={handleLogout} />
  </>
}

const BlogForm = (props) => {
  const titleText = 'Title:'
  const authorText = 'Author:'
  const urlText = 'url:'
  const submitButtonText = 'create'

  return (
    <>
      <Header text={"Create new"} level={"h2"} />
      <form onSubmit={props.onSubmit}>
        <Input header={titleText} type={"text"} value={props.title} name={"Title"} handleChange={props.handleTitleChange} />
        <Input header={authorText} type={"text"} value={props.author} name={"Username"} handleChange={props.handleAuthorChange} />
        <Input header={urlText} type={"text"} value={props.url} name={"Username"} handleChange={props.handleUrlChange} />
        <p> </p>
        <Button type="submit" text={submitButtonText} />
      </form>
    </>
  )
}

const BlogsSection = ({blogs}) => {
  return <>
    <Header text={"List of blogs"} level={"h2"} />
    {
      blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )
    }
  </>
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [errorState, setErrorMessage] = useState({ message:null, msgTimeoutId:null})
  const [successState, setSuccessMessage] = useState({ message:null, msgTimeoutId:null})
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [newAuthor, setNewAuthor] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newUrl, setNewUrl] = useState('')
  const [addBlogInProgress, setAddBlogInProgress] = useState(false)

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
      showMessage(setSuccessMessage, `Login successful. Welcome ${user.name}`, successState.msgTimeoutId)
    } catch (exception) {
      showMessage(setErrorMessage, 'wrong username or password', errorState.msgTimeoutId)
    }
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
    emptyBlogFields()

    showMessage(setSuccessMessage, `logout successful`, successState.msgTimeoutId)
  }
  
  const addBlog = async (event) => {
    event.preventDefault()

    if(addBlogInProgress)
      return

    //Seems useless to send to backend if we know required data is missing
    if (!newTitle || !newAuthor || !newUrl) {
      showMessage(setErrorMessage, 'Please set a title, author and an url for the blog', errorState.msgTimeoutId)
      return
    }

    const blogObject = {
      title: newTitle,
      author: newAuthor,
      url: newUrl
    }

    setAddBlogInProgress(true)
    const returnedBlog = await blogService.create(blogObject)
    setAddBlogInProgress(false)

    setBlogs(blogs.concat(returnedBlog))
    emptyBlogFields()

    showMessage(setSuccessMessage, `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`, successState.msgTimeoutId)
  }

  const emptyBlogFields = () => {
    setNewTitle('')
    setNewAuthor('')
    setNewUrl('')
  }

  const renderMainHeader = () => {
    if (user)
      return <Header text={"Blogs"} level={"h1"} />
    
    return <Header text={"Log in to application"} level={"h1"} />
  }

  const renderContent = () => {
    if (user){
      const loggedInSectionProps = { name:user.name, handleLogout:logout }
      const blogFormSectionProps = { 
        onSubmit: addBlog,
        title: newTitle, 
        handleTitleChange: getHandleMethod(setNewTitle), 
        author: newAuthor, 
        handleAuthorChange: getHandleMethod(setNewAuthor), 
        url: newUrl, 
        handleUrlChange: getHandleMethod(setNewUrl)
      }
      const blogsSectionProps = { blogs:blogs }
      return <BlogSection loggedInSectionProps={loggedInSectionProps} blogFormSectionProps={blogFormSectionProps} blogsSectionProps={blogsSectionProps} />
    }
    
    return <LoginSection handleLogin={handleLogin} username={username} handleNameChange={getHandleMethod(setUsername)} password={password} handlePasswordChange={getHandleMethod(setPassword)} />
  }

  return (
    <div>
      {renderMainHeader()}
      <Notification message={successState.message} classname={"success"} />
      <Notification message={errorState.message} classname={"error"} />
      {renderContent()}
    </div>
  )
}

export default App