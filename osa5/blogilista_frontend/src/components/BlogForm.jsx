import { useState, useImperativeHandle, forwardRef, useContext } from 'react'
import { MessageContext } from '../App';
import getHandleMethod from '../utils/functions'
import Header from './Header'
import Input from './Input'
import Button from './Button'

const BlogForm = forwardRef(({createBlog}, ref) => {
  const [newAuthor, setNewAuthor] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newUrl, setNewUrl] = useState('')
  const [addBlogInProgress, setAddBlogInProgress] = useState(false)
  const { showSuccessMessage, showErrorMessage } = useContext(MessageContext)

  const titleText = 'Title:'
  const authorText = 'Author:'
  const urlText = 'url:'
  const submitButtonText = 'create'

  const addBlog = async (event) => {
    event.preventDefault()

    if(addBlogInProgress)
      return

    //Seems useless to send to backend if we know required data is missing
    if (!newTitle || !newAuthor || !newUrl) {
      showErrorMessage('Please set a title, author and an url for the blog')
      return
    }

    const blogObject = {
      title: newTitle,
      author: newAuthor,
      url: newUrl
    }

    setAddBlogInProgress(true)

    const timeoutId = setTimeout(() => {
      setAddBlogInProgress(false)
    }, 5000)

    const returnedBlog = await createBlog(blogObject)

    if (returnedBlog) {
      setAddBlogInProgress(false)
      clearTimeout(timeoutId)
    }

    emptyBlogFields()
    showSuccessMessage(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`)
  }

  const emptyBlogFields = () => {
    setNewTitle('')
    setNewAuthor('')
    setNewUrl('')
  }

  useImperativeHandle(ref, () => {
    return {
      emptyBlogFields
    }
  })

  return (
    <>
      <Header text={"Create new"} level={"h2"} />
      <form onSubmit={addBlog}>
        <Input header={titleText} type={"text"} value={newTitle} name={"Title"} handleChange={getHandleMethod(setNewTitle)} />
        <Input header={authorText} type={"text"} value={newAuthor} name={"Username"} handleChange={getHandleMethod(setNewAuthor)} />
        <Input header={urlText} type={"text"} value={newUrl} name={"url"} handleChange={getHandleMethod(setNewUrl)} />
        <p> </p>
        <Button type="submit" text={submitButtonText} />
      </form>
    </>
  )
})

export default BlogForm