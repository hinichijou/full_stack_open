import { useSelector } from 'react-redux'
import functions from '../utils/functions'

const Notification = () => {
  const notification = useSelector((state) => state.notification.message)
  const classname = useSelector((state) => state.notification.class)
  const content = functions.checkIfStringEmpty(notification) ? null : (
    <div className={classname}> {notification} </div>
  )
  return content
}

export default Notification
