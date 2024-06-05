import { useSelector, useDispatch } from 'react-redux'

import Header from './Header'
import BlogForm from './BlogForm'
import ListBlog from './ListBlog'
import Togglable from './Togglable'
import { setFormVisibility } from '../reducers/blogFormReducer'

const BlogsSection = () => {
  const blogs = useSelector((state) => state.blog)
  const blogElements = []
  for (const blog of blogs) {
    blogElements.push(<ListBlog key={blog.id} blog={blog} />)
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
