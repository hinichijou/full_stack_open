import { useState, useContext } from 'react'
import { MessageContext } from '../App';
import { BlogContext } from '../App';
import TextWithButton from './TextWithButton'
import functions from '../utils/functions'

const Blog = ({ blog }) => {
  const [fullInfoState, setBlogState] = useState(false)
  const [likeInProgress, setLikeInProgress] = useState(false)
  const { showSuccessMessage, showErrorMessage } = useContext(MessageContext)
  const { modifyBlog } = useContext(BlogContext)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const likeBlog = async (blog) => {
    if(likeInProgress)
      return

    const timeoutId = functions.setNetworkRequestWaitStateTrue(setLikeInProgress, 5000)
    //React state should not be modified directly
    const { user, ...newBlog } = blog
    newBlog.likes = newBlog.likes + 1
    try {
      const returnedBlog = await modifyBlog(newBlog)
      //console.log(returnedBlog)
      showSuccessMessage(`Successfully liked the blog: ${returnedBlog.title} by ${returnedBlog.author}`)
    } catch (error) {
      console.log(error)
      showErrorMessage(`Like unsuccessful. Please try again later.`)
    }

    functions.setNetworkRequestWaitStateFalse(setLikeInProgress, timeoutId)
  }

  const renderBlog = () => {
    if (fullInfoState) {
      return <> 
        <TextWithButton tag={"div"} text={`${blog.title} ${blog.author}`} buttonType={"button"} buttonText={"hide"} handleClick={() => setBlogState(false)} />
        <div>{blog.url}</div>
        <TextWithButton tag={"div"} text={`likes ${blog.likes}`} buttonType={"button"} buttonText={"like"} handleClick={() => likeBlog(blog)} />
        <div>{blog.user.name}</div>
      </>
    }

    return <TextWithButton tag={"span"} text={`${blog.title} ${blog.author}`} buttonType={"button"} buttonText={"view"} handleClick={() => setBlogState(true)} />
  }

  return (
    <div style={blogStyle}>
      <div>
        {renderBlog()}
      </div>
    </div>
  )
}

export default Blog