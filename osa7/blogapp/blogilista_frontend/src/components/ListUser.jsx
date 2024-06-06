import { Link } from 'react-router-dom'
import { TableCell, TableRow } from '@mui/material'

const ListUser = ({ userBlogs }) => {
  return (
    <TableRow key={userBlogs[1][0].id}>
      <TableCell>
        <Link
          to={`/users/${userBlogs[1][0].user.id}`}
          state={{ userBlogs: userBlogs }}
        >
          {userBlogs[0]}
        </Link>
      </TableCell>
      <TableCell>{userBlogs[1].length}</TableCell>
    </TableRow>
  )
}

export default ListUser
