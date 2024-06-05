import { useSelector } from 'react-redux'

import Header from './Header'
import ListUser from './ListUser'

const UsersSection = () => {
  const blogs = useSelector((state) => state.blog)

  const blogsByUser = Object.groupBy(blogs, ({ user }) => user.name)
  const userElements = []

  for (const blogsForUser of Object.entries(blogsByUser)) {
    //console.log(blogsForUser)
    userElements.push(
      <ListUser key={blogsForUser[0]} userBlogs={blogsForUser} />,
    )
  }

  return (
    <>
      <Header text={'Users'} level={'h2'} />
      <table>
        <tbody>
          <tr>
            <td>&nbsp;</td>
            <th scope="col">blogs created</th>
          </tr>
          {userElements}
        </tbody>
      </table>
    </>
  )
}

UsersSection.displayName = 'UserSection'

export default UsersSection
