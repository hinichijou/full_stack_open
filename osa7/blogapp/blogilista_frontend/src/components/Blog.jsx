import { useSelector, useDispatch } from 'react-redux'
import { useLocation } from 'react-router'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'
import { List, ListItem, Box } from '@mui/material'

import Header from './Header'
import TextWithButton from './TextWithButton'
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
        <ListItem sx={{ display: 'list-item', height: 30 }} key={i}>
          {blog.comments[i]}
        </ListItem>,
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
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          p: 1,
          m: 1,
          borderRadius: 1,
          gap: 2,
        }}
      >
        <div>
          <a href={blog.url}>{blog.url}</a>
        </div>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: 200,
            gap: 4,
            flexDirection: 'row',
          }}
        >
          <TextWithButton
            tag={'div'}
            text={`likes ${blog.likes}`}
            buttonType={'button'}
            buttonText={'like'}
            handleClick={() => dispatch(likeBlog(blog))}
          />
        </Box>
        <div>added by {blog.user.name}</div>
      </Box>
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
        <TextField
          size="small"
          name="comment"
          label="comment"
          style={{ marginRight: 10 }}
        />
        <Button variant="contained" color="primary" type="submit">
          add comment
        </Button>
      </form>

      <List
        key={blog.id}
        sx={{
          listStyleType: 'disc',
          ml: 2,
        }}
      >
        {renderComments()}
      </List>
    </>
  )
}

export default Blog
