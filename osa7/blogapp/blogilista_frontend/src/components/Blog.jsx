import { useState, useContext } from 'react'
import { useDispatch } from 'react-redux'

import { UserContext } from '../App'
import TextWithButton from './TextWithButton'
import Button from './Button'
import functions from '../utils/functions'
import { likeBlog, deleteBlog } from '../reducers/blogReducer'

const Blog = ({ blog }) => {
  const [fullInfoState, setBlogState] = useState(false)
  const [likeInProgress, setLikeInProgress] = useState(false)
  const [removeInProgress, setRemoveInProgress] = useState(false)
  const { user } = useContext(UserContext)
  const dispatch = useDispatch()

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
  }

  const like = async (blog) => {
    if (likeInProgress) return

    const timeoutId = functions.setNetworkRequestWaitStateTrue(
      setLikeInProgress,
      5000,
    )

    dispatch(likeBlog(blog))

    functions.setNetworkRequestWaitStateFalse(setLikeInProgress, timeoutId)
  }

  const removeBlog = async (blog) => {
    if (
      removeInProgress ||
      !window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)
    )
      return

    const timeoutId = functions.setNetworkRequestWaitStateTrue(
      setRemoveInProgress,
      5000,
    )

    dispatch(deleteBlog(blog))

    functions.setNetworkRequestWaitStateFalse(setRemoveInProgress, timeoutId)
  }

  const renderBlog = () => {
    if (fullInfoState) {
      return (
        <>
          <TextWithButton
            tag={'div'}
            text={`${blog.title} ${blog.author}`}
            buttonType={'button'}
            buttonText={'hide'}
            handleClick={() => setBlogState(false)}
          />
          <div>{blog.url}</div>
          <TextWithButton
            tag={'div'}
            text={`likes ${blog.likes}`}
            buttonType={'button'}
            buttonText={'like'}
            handleClick={() => like(blog)}
          />
          <div>{blog.user.name}</div>
          {user.username === blog.user.username && (
            <Button
              type="button"
              onClick={() => removeBlog(blog)}
              text="remove"
            />
          )}
        </>
      )
    }

    return (
      <TextWithButton
        tag={'span'}
        text={`${blog.title} ${blog.author}`}
        buttonType={'button'}
        buttonText={'view'}
        handleClick={() => setBlogState(true)}
      />
    )
  }

  return (
    <div style={blogStyle}>
      <div>{renderBlog()}</div>
    </div>
  )
}

export default Blog
