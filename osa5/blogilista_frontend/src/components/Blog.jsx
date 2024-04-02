import { useState } from 'react'
import TextWithButton from './TextWithButton'
import Span from './Span'

const Blog = ({ blog }) => {
  const [fullInfoState, setBlogState] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const renderBlog = () => {
    if (fullInfoState) {
      return <> 
        <TextWithButton tag={"div"} text={`${blog.title} ${blog.author}`} buttonType={"button"} buttonText={"hide"} handleClick={() => setBlogState(false)} />
        <div>{blog.url}</div>
        <TextWithButton tag={"div"} text={`likes ${blog.likes}`} buttonType={"button"} buttonText={"like"} handleClick={event => {console.log('tööt')}} />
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