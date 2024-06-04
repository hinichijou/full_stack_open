import { useDispatch } from 'react-redux'

import { setNotification } from '../reducers/notificationReducer'

export const successMessageType = 'success'
export const errorMessageType = 'error'
export const basicNotificationTimeSeconds = 5

export const setSuccessNotification = (message) => {
  return setNotification(
    message,
    successMessageType,
    basicNotificationTimeSeconds,
  )
}

export const setErrorNotification = (message) => {
  return setNotification(
    message,
    errorMessageType,
    basicNotificationTimeSeconds,
  )
}

export const useNotification = () => {
  const dispatch = useDispatch()

  const successNotification = (message) => {
    dispatch(setSuccessNotification(message))
  }

  const errorNotification = (message) => {
    dispatch(setErrorNotification(message))
  }

  return {
    successNotification,
    errorNotification,
  }
}
