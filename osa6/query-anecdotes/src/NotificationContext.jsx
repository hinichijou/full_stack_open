import { createContext, useReducer, useContext } from 'react'

const clearType = "CLEAR"

const notificationReducer = (state, action) => {
  //console.log(`Show notification: ${action.payload}`)

  switch (action.type) {
    case clearType:
      return {message: null, timeoutId: null}
    default: 
      return action.payload
  }
}

const NotificationContext = createContext()

export const useNotificationValue = () => {
  const value = useContext(NotificationContext)
  //console.log(value)
  return value[0].message
}

export const useNotificationDispatch = () => {
  const [notification, dispatch] = useContext(NotificationContext)
  return msg => {
    clearTimeout(notification.timeoutId)
    const newTimeoutId = setTimeout(() => {
      dispatch({ type: clearType })
    }, 5000)

    dispatch({ payload: {message: msg, timeoutId: newTimeoutId} })
  }
}

export const NotificationContextProvider = (props) => {
  const [notification, notificationDispatch] = useReducer(notificationReducer, {message: null, timeoutId: null})

  return (
    <NotificationContext.Provider value={[notification, notificationDispatch]}>
      {props.children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext