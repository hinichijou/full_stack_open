import { useRef, useImperativeHandle, forwardRef } from 'react'
import TextWithButton from './TextWithButton'
import Header from './Header'
import BlogForm from './BlogForm'
import Blog from './Blog'
import Togglable from './Togglable'

const LoggedinSection = ({name, handleLogout}) => {
  return <>
    <TextWithButton tag={"p"} text={`${name} logged in`} buttonType={"button"} buttonText={"logout"} handleClick={handleLogout} />
  </>
}

const BlogsSection = ({blogs}) => {
  return <>
    <Header text={"List of blogs"} level={"h2"} />
    {
      blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )
    }
  </>
}

const BlogSection = forwardRef(({name, handleLogout, createBlog, blogs}, ref) => {
  const blogFormRef = useRef()
  const blogFormToggleRef = useRef()

  useImperativeHandle(ref, () => {
    return {
      emptyBlogFields,
      toggleVisibility
    }
  })

  const emptyBlogFields = () => {
    blogFormRef.current.emptyBlogFields()
  }

  const toggleVisibility = () => {
    blogFormToggleRef.current.toggleVisibility()
  }

  return <>
    <LoggedinSection name={name} handleLogout={handleLogout} />
    <Togglable buttonLabel='create new blog' ref={blogFormToggleRef}>
      <BlogForm createBlog={createBlog} ref={blogFormRef} />
    </Togglable>
    <BlogsSection blogs={blogs} />
  </>
})

export default BlogSection