import { useSelector } from 'react-redux'
import {
  Table,
  TableBody,
  TableContainer,
  Paper,
  TableRow,
  TableHead,
  TableCell,
} from '@mui/material'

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
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>&nbsp;</TableCell>
              <TableCell scope="col">blogs created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>{userElements}</TableBody>
        </Table>
      </TableContainer>
    </>
  )
}

UsersSection.displayName = 'UserSection'

export default UsersSection
