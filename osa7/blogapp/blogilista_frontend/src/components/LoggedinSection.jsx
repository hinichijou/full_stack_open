import { useSelector, useDispatch } from 'react-redux'

import TextWithButton from './TextWithButton'
import { logout } from '../reducers/loginReducer'

const LoggedinSection = () => {
  const dispatch = useDispatch()
  const name = useSelector((state) => state.user.name)

  return (
    <>
      <TextWithButton
        tag={'span'}
        text={`${name} logged in`}
        buttonType={'button'}
        buttonText={'logout'}
        handleClick={() => dispatch(logout())}
      />
    </>
  )
}

LoggedinSection.displayName = 'LoggedinSection'

export default LoggedinSection
