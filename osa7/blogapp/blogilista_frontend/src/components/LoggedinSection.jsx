import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import TextWithButton from './TextWithButton'
import { logout } from '../reducers/loginReducer'

const LoggedinSection = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const name = useSelector((state) => state.user.name)

  const doLogout = () => {
    dispatch(logout())
    //There seems to be no sensible way of clearing browser back stack so just enforce the flow with navigate on login and logout
    navigate('/', { replace: true })
  }

  return (
    <>
      <TextWithButton
        tag={'span'}
        text={`${name} logged in`}
        buttonType={'button'}
        buttonText={'logout'}
        handleClick={() => doLogout()}
      />
    </>
  )
}

LoggedinSection.displayName = 'LoggedinSection'

export default LoggedinSection
