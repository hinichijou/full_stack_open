import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import checkIfStringEmpty  from '../utility/utility'
import { showNotification } from '../reducers/notificationReducer'

const Notification = () => {
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(showNotification('Welcome!'))
  }, [])

  const notification = useSelector(state => state.notification.message)
  const style = {
    border: 'solid',
    padding: 10,
    borderWidth: 1
  }
  const content = checkIfStringEmpty(notification) ? null : <div style={style}> {notification} </div>
  return (
    content
  )
}

export default Notification