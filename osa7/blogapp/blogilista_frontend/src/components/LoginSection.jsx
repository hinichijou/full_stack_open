import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'

import Input from './Input'
import { login } from '../reducers/loginReducer'
import { useLoginField } from '../hooks'

const LoginSection = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const username = useLoginField('username', 'username', 'text')
  const password = useLoginField('password', 'password', 'password')

  const doLogin = (event) => {
    event.preventDefault()
    dispatch(login(event))
    //There seems to be no sensible way of clearing browser back stack so just enforce the flow with navigate on login and logout
    navigate('/', { replace: true })
  }

  return (
    <div>
      <form onSubmit={(event) => doLogin(event)}>
        <Input {...username} />
        <Input {...password} />
        <Button variant="contained" color="primary" type="submit">
          login
        </Button>
      </form>
    </div>
  )
}

LoginSection.displayName = 'LoginSection'

export default LoginSection
