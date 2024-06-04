import { useDispatch, useSelector } from 'react-redux'

import { setNotification } from '../reducers/notificationReducer'
import { setFormField } from '../reducers/blogFormReducer'
import { setLoginField } from '../reducers/loginReducer'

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

export const useField = (header, name, reducer, toDispatch, type = 'text') => {
  const value = useSelector((state) => state[reducer][name])

  const dispatch = useDispatch()

  const handleChange = (event) => {
    dispatch(toDispatch(event))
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
  }
}

export const useBlogField = (header, name) => {
  return useField(header, name, 'blogForm', (event) => {
    return setFormField(name, event.target.value)
  })
}

export const useLoginField = (header, name, type) => {
  return useField(
    header,
    name,
    'login',
    (event) => {
      return setLoginField(name, event.target.value)
    },
    type,
  )
}
