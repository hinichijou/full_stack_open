const User = ({ userBlogs }) => {
  return (
    <tr>
      <td>{userBlogs[0]}</td>
      <td>{userBlogs[1].length}</td>
    </tr>
  )
}

export default User
