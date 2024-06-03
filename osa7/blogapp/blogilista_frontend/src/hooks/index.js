import { useDispatch } from 'react-redux'

import { setNotification } from '../reducers/notificationReducer'

const successMessageType = 'success'
const errorMessageType = 'error'
const basicNotificationTimeSeconds = 5

export const useNotification = () => {
  const dispatch = useDispatch()

  const successNotification = (message) => {
    dispatch(
      setNotification(
        message,
        successMessageType,
        basicNotificationTimeSeconds,
      ),
    )
  }

  const errorNotification = (message) => {
    dispatch(
      setNotification(message, errorMessageType, basicNotificationTimeSeconds),
    )
  }

  return {
    successNotification,
    errorNotification,
  }
}
