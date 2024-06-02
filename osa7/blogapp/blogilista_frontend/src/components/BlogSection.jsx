import { useRef, useImperativeHandle, forwardRef, useContext } from 'react'
import { BlogContext } from '../App'
import TextWithButton from './TextWithButton'
import Header from './Header'
import BlogForm from './BlogForm'
import Blog from './Blog'
import Togglable from './Togglable'

const LoggedinSection = ({ name, handleLogout }) => {
    return (
        <>
            <TextWithButton
                tag={'p'}
                text={`${name} logged in`}
                buttonType={'button'}
                buttonText={'logout'}
                handleClick={handleLogout}
            />
        </>
    )
}

const BlogsSection = () => {
    const { blogs } = useContext(BlogContext)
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

const BlogSection = forwardRef(({ name, handleLogout, createBlog }, ref) => {
    const blogFormRef = useRef()
    const blogFormToggleRef = useRef()

    useImperativeHandle(ref, () => {
        return {
            emptyBlogFields,
            toggleVisibility,
        }
    })

    const emptyBlogFields = () => {
        blogFormRef.current.emptyBlogFields()
    }

    const toggleVisibility = () => {
        blogFormToggleRef.current.toggleVisibility()
    }

    return (
        <>
            <LoggedinSection name={name} handleLogout={handleLogout} />
            <Togglable buttonLabel="create new blog" ref={blogFormToggleRef}>
                <BlogForm createBlog={createBlog} ref={blogFormRef} />
            </Togglable>
            <BlogsSection />
        </>
    )
})

BlogSection.displayName = 'BlogSection'

export default BlogSection
