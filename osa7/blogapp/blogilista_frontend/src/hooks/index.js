import { useDispatch, useSelector } from 'react-redux'

import { setNotification } from '../reducers/notificationReducer'
import { setFormField } from '../reducers/blogFormReducer'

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

export const useBlogField = (header, name) => {
  const type = 'text'
  const value = useSelector((state) => state.blogForm[name])
  const dispatch = useDispatch()

  const handleChange = (event) => {
    dispatch(setFormField(name, event.target.value))
  }

  // const reset = () => {
  //   dispatch(setForm(name, ''))
  // }

  return {
    header,
    name,
    type,
    value,
    handleChange,
    //reset,
  }
}
