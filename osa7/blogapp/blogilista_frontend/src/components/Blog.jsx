import { useSelector, useDispatch } from 'react-redux'
import { useLocation } from 'react-router'
import { useNavigate } from 'react-router-dom'

import Header from './Header'
import TextWithButton from './TextWithButton'
import Button from './Button'
import { likeBlog, deleteBlog } from '../reducers/blogReducer'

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
    </>
  )
}

export default Blog
