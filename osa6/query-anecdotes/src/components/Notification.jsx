import { useNotificationValue} from '../NotificationContext'
import checkIfStringEmpty  from '../utility/utility'

const Notification = () => {
  const notification = useNotificationValue()

  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1,
    marginBottom: 5
  }

  const content = checkIfStringEmpty(notification) ? null : <div style={style}> {notification} </div>
  return (
    content
  )
}

export default Notification
