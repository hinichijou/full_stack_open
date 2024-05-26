import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import checkIfStringEmpty  from '../utility/utility'
import { setNotification } from '../reducers/notificationReducer'

const Notification = () => {
  const dispatch = useDispatch()

  //The dispatch function reference will be stable as long as the same store instance is being passed to the <Provider>. Normally, that store instance never changes in an application.
  //However, the React hooks lint rules do not know that dispatch should be stable, and will warn that the dispatch variable should be added to dependency arrays for useEffect and useCallback. The simplest solution is to do just that
  useEffect(()=>{
    dispatch(setNotification('Welcome!', 3))
  }, [dispatch])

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