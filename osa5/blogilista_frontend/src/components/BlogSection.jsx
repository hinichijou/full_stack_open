import TextWithButton from './TextWithButton'
import Header from './Header'
import BlogForm from './BlogSection'
import Blog from './Blog'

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

const BlogSection = ({name, handleLogout, createBlog, blogs}) => {
  return <>
    <LoggedinSection blogs={blogs} />
    <BlogForm createBlog={createBlog}/>
    <BlogsSection name={name} handleLogout={handleLogout} />
  </>
}

export default BlogSection