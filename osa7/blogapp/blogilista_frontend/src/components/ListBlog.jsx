import { Link } from 'react-router-dom'
import { TableCell, TableRow } from '@mui/material'

const ListBlog = ({ blog }) => {
  return (
    <TableRow key={blog.id}>
      <TableCell>
        <Link to={`/blogs/${blog.id}`} state={{ selectedBlog: blog }}>
          {blog.title}
        </Link>
      </TableCell>
      <TableCell>{blog.author}</TableCell>
    </TableRow>
  )
}

export default ListBlog
