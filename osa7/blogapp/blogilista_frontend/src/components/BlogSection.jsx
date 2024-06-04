import { useSelector, useDispatch } from 'react-redux'

import TextWithButton from './TextWithButton'
import Header from './Header'
import BlogForm from './BlogForm'
import Blog from './Blog'
import Togglable from './Togglable'
import { setFormVisibility } from '../reducers/blogFormReducer'
import { logout } from '../reducers/loginReducer'

const LoggedinSection = () => {
  const dispatch = useDispatch()
  const name = useSelector((state) => state.user.name)

  return (
    <>
      <TextWithButton
        tag={'p'}
        text={`${name} logged in`}
        buttonType={'button'}
        buttonText={'logout'}
        handleClick={() => dispatch(logout())}
      />
    </>
  )
}

const BlogsSection = () => {
  const blogs = useSelector((state) => state.blog)
  const blogElements = []
  for (const blog of blogs) {
    blogElements.push(<Blog key={blog.id} blog={blog} />)
  }
  return (
    <>
      <Header text={'List of blogs'} level={'h2'} />
      {blogElements}
    </>
  )
}

const BlogSection = () => {
  const dispatch = useDispatch()

  return (
    <>
      <LoggedinSection />
      <Togglable
        buttonLabel="create new blog"
        visible={useSelector((state) => state.blogForm.visible)}
        setVisible={(visible) => dispatch(setFormVisibility(visible))}
      >
        <BlogForm />
      </Togglable>
      <BlogsSection />
    </>
  )
}

BlogSection.displayName = 'BlogSection'

export default BlogSection
