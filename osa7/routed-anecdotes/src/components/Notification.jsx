import { useContext } from 'react'
import checkIfStringEmpty  from '../utility/utility'
import { NotificationMessageContext } from '../App'

const Notification = () => {
  const { message } = useContext(NotificationMessageContext)

  //console.log(`Show message ${message}`)

  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 5
  }

  const content = checkIfStringEmpty(message) ? null : <div style={style}> {message} </div>
  return (
    content
  )
}

export default Notification
