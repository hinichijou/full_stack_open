import { Link } from 'react-router-dom'

const ListUser = ({ userBlogs }) => {
  return (
    <tr>
      <td>
        <Link
          to={`/users/${userBlogs[1][0].user.id}`}
          state={{ userBlogs: userBlogs }}
        >
          {userBlogs[0]}
        </Link>
      </td>
      <td>{userBlogs[1].length}</td>
    </tr>
  )
}

export default ListUser
