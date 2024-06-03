import { useState, useImperativeHandle, forwardRef } from 'react'

import functions from '../utils/functions'
import { useNotification } from '../hooks'
import Header from './Header'
import Input from './Input'
import Button from './Button'

const BlogForm = forwardRef(({ createBlog }, ref) => {
  const [newAuthor, setNewAuthor] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newUrl, setNewUrl] = useState('')
  const [addBlogInProgress, setAddBlogInProgress] = useState(false)
  const { successNotification, errorNotification } = useNotification()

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

    try {
      const returnedBlog = await createBlog(blogObject)
      //console.log(returnedBlog)
      emptyBlogFields()
      successNotification(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
      )
    } catch (error) {
      console.log(error)
      errorNotification(
        'New blog creation unsuccessful. Please try again later.',
      )
    }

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
