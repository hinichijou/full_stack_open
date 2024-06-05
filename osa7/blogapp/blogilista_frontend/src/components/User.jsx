import { useLocation } from 'react-router'
import { Link } from 'react-router-dom'

import Header from './Header'

const User = () => {
  const userBlogs = useLocation().state.userBlogs

  //Possibly unnecessary:
  //React Router v6 uses the new History API to manage the browser history, which allows it to maintain the state even when the page is refreshed.
  //This means that the components and their states will be preserved when the user refreshes the page, as long as the URL remains the same.
  if (!userBlogs) return null

  const blogElements = []

  for (const blog of userBlogs[1]) {
    blogElements.push(
      <ul key={blog.id}>
        <li key={blog.id}>
          <Link to={`/blogs/${blog.id}`} state={{ selectedBlog: blog }}>
            {blog.title}
          </Link>
        </li>
      </ul>,
    )
  }

  return (
    <>
      <Header text={userBlogs[0]} level={'h2'} />
      <Header text={'Added blogs'} level={'h3'} />
      {blogElements}
    </>
  )
}

export default User
