import { useSelector } from 'react-redux'
import { Alert } from '@mui/material'

import functions from '../utils/functions'

const Notification = () => {
  const notification = useSelector((state) => state.notification.message)
  const classname = useSelector((state) => state.notification.class)
  const content = functions.checkIfStringEmpty(notification) ? null : (
    <Alert severity={classname}> {notification} </Alert>
  )
  return content
}

export default Notification
