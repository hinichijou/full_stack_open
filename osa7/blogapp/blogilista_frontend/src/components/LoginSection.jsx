import { useDispatch } from 'react-redux'

import Input from './Input'
import { login } from '../reducers/loginReducer'
import { useLoginField } from '../hooks'

const LoginSection = () => {
  const dispatch = useDispatch()

  const username = useLoginField('username', 'username', 'text')
  const password = useLoginField('password', 'password', 'password')

  return (
    <div>
      <form onSubmit={(event) => dispatch(login(event))}>
        <Input {...username} />
        <Input {...password} />
        <button type="submit">login</button>
      </form>
    </div>
  )
}

LoginSection.displayName = 'LoginSection'

export default LoginSection
