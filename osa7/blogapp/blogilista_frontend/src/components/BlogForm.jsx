import { useDispatch } from 'react-redux'
import { Button } from '@mui/material'

import { sendBlogForm } from '../reducers/blogFormReducer'
import { useBlogField } from '../hooks'
import Header from './Header'
import Input from './Input'

const BlogForm = () => {
  const dispatch = useDispatch()

  const submitButtonText = 'create'

  const author = useBlogField('Author:', 'author')
  const title = useBlogField('Title:', 'title')
  const url = useBlogField('url:', 'url')

  return (
    <>
      <Header text={'Create new'} level={'h2'} />
      <form onSubmit={(event) => dispatch(sendBlogForm(event))}>
        <Input {...title} />
        <Input {...author} />
        <Input {...url} />
        <p> </p>
        <Button variant="contained" color="primary" type="submit">
          {submitButtonText}
        </Button>
      </form>
    </>
  )
}

BlogForm.displayName = 'BlogForm'

export default BlogForm
