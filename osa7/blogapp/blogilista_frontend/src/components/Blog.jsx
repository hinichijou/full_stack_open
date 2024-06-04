import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import TextWithButton from './TextWithButton'
import Button from './Button'
import { likeBlog, deleteBlog } from '../reducers/blogReducer'

const Blog = ({ blog }) => {
  const [fullInfoState, setBlogState] = useState(false)
  const dispatch = useDispatch()
  const username = useSelector((state) => state.user.username)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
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
            handleClick={() => dispatch(likeBlog(blog))}
          />
          <div>{blog.user.name}</div>
          {username === blog.user.username && (
            <Button
              type="button"
              onClick={() => dispatch(deleteBlog(blog))}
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
