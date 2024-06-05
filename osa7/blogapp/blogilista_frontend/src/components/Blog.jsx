import { useSelector, useDispatch } from 'react-redux'
import { useLocation } from 'react-router'
import { useNavigate } from 'react-router-dom'

import Header from './Header'
import TextWithButton from './TextWithButton'
import Button from './Button'
import { likeBlog, deleteBlog, commentBlog } from '../reducers/blogReducer'

const Blog = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const username = useSelector((state) => state.user.username)
  const blogs = useSelector((state) => state.blog)

  //This way we are hooked to the react state.
  //Seems sort of dumb as we already have the same information but not sure how to update the blog passed as state when voting.
  //This way the view gets re-rendered after a like.
  const blogById = (id) => blogs.find((a) => a.id === id)
  const blog = blogById(useLocation().state.selectedBlog.id)

  if (!blog) return null

  const sendComment = (event) => {
    event.preventDefault()
    dispatch(commentBlog(blog.id, event.target.comment.value))
    event.target.comment.value = ''
  }

  const renderComments = () => {
    if (!blog.comments) return null

    const commentElements = []

    for (let i = 0; i < blog.comments.length; i++) {
      commentElements.push(
        <ul key={i} style={{ flex: 1, height: 10 }}>
          <li key={i}>{blog.comments[i]}</li>
        </ul>,
      )
    }

    const renderElements = () => {
      if (commentElements.length > 0) return commentElements

      return <p>No comments for this blog. How about posting one now?</p>
    }

    return <>{renderElements()}</>
  }

  return (
    <>
      <Header text={blog.title} level={'h2'} />
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <TextWithButton
        tag={'div'}
        text={`likes ${blog.likes}`}
        buttonType={'button'}
        buttonText={'like'}
        handleClick={() => dispatch(likeBlog(blog))}
      />
      <div>added by {blog.user.name}</div>
      {username === blog.user.username && (
        <Button
          type="button"
          onClick={() => {
            dispatch(deleteBlog(blog))
            navigate('/')
          }}
          text="remove"
        />
      )}
      <Header text={'Comments'} level={'h3'} />
      <form onSubmit={(event) => sendComment(event)}>
        <input name="comment" />
        <Button type="submit" text={'add comment'} />
      </form>
      {renderComments()}
    </>
  )
}

export default Blog
