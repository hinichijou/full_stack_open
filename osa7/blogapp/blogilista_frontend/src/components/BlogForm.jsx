import { useState, useImperativeHandle, forwardRef } from 'react'
import { useDispatch } from 'react-redux'

import functions from '../utils/functions'
import { useNotification } from '../hooks'
import { createBlog } from '../reducers/blogReducer'
import Header from './Header'
import Input from './Input'
import Button from './Button'

const BlogForm = forwardRef(({ blogSectionRef }, ref) => {
  const [newAuthor, setNewAuthor] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newUrl, setNewUrl] = useState('')
  const [addBlogInProgress, setAddBlogInProgress] = useState(false)
  const { errorNotification: errorNotification } = useNotification()
  const dispatch = useDispatch()

  const titleText = 'Title:'
  const authorText = 'Author:'
  const urlText = 'url:'
  const submitButtonText = 'create'

  const addBlog = async (event) => {
    event.preventDefault()

    if (addBlogInProgress) return

    //Seems useless to send to backend if we know required data is missing
    if (!newTitle || !newAuthor || !newUrl) {
      errorNotification('Please set a title, author and an url for the blog')
      return
    }

    const blogObject = {
      title: newTitle,
      author: newAuthor,
      url: newUrl,
    }

    const timeoutId = functions.setNetworkRequestWaitStateTrue(
      setAddBlogInProgress,
      5000,
    )

    blogSectionRef.current.toggleVisibility()
    dispatch(createBlog(blogObject))

    emptyBlogFields()

    functions.setNetworkRequestWaitStateFalse(setAddBlogInProgress, timeoutId)
  }

  const emptyBlogFields = () => {
    setNewTitle('')
    setNewAuthor('')
    setNewUrl('')
  }

  useImperativeHandle(ref, () => {
    return {
      emptyBlogFields,
    }
  })

  return (
    <>
      <Header text={'Create new'} level={'h2'} />
      <form onSubmit={addBlog}>
        <Input
          header={titleText}
          type={'text'}
          value={newTitle}
          name={'Title'}
          handleChange={functions.getHandleMethod(setNewTitle)}
        />
        <Input
          header={authorText}
          type={'text'}
          value={newAuthor}
          name={'Author'}
          handleChange={functions.getHandleMethod(setNewAuthor)}
        />
        <Input
          header={urlText}
          type={'text'}
          value={newUrl}
          name={'url'}
          handleChange={functions.getHandleMethod(setNewUrl)}
        />
        <p> </p>
        <Button type="submit" text={submitButtonText} />
      </form>
    </>
  )
})

BlogForm.displayName = 'BlogForm'

export default BlogForm
