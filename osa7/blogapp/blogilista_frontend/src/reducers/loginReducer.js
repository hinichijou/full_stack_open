import { createSlice } from '@reduxjs/toolkit'

import loginService from '../services/login'
import blogService from '../services/blogs'
import { setErrorNotification, setSuccessNotification } from '../hooks'
import { setUser, clearUser } from '../reducers/userReducer'
import config from '../utils/config'

const initialState = { username: '', password: '' }

const loginSlice = createSlice({
  name: 'login',
  initialState: initialState,
  reducers: {
    setLogin(state, action) {
      state[action.payload.name] = action.payload.content
    },
    clearLogin() {
      return initialState
    },
  },
})

export const { setLogin, clearLogin } = loginSlice.actions

export const setLoginField = (name, content) => {
  return (dispatch) => {
    //console.log(`Set field: ${name} content to ${content}`)

    const login = { name, content }

    dispatch(setLogin(login))
  }
}

export const login = (event) => {
  return async (dispatch, getState) => {
    event.preventDefault()
    const state = getState().login
    console.log(`Logging in with user: ${state.username}`)
    try {
      const user = await loginService.login({
        username: state.username,
        password: state.password,
      })

      window.localStorage.setItem(
        config.local_userdata_key,
        JSON.stringify(user),
      )

      blogService.setToken(user.token)
      dispatch(setUser(user))
      dispatch(clearLogin())
      dispatch(setSuccessNotification(`Login successful. Welcome ${user.name}`))
    } catch (error) {
      console.log(error.message)
      dispatch(
        setErrorNotification(
          `error: ${error.message}. Possibly wrong username or password`,
        ),
      )
    }
  }
}

export const logout = () => {
  return (dispatch) => {
    console.log(`Logging out`)
    window.localStorage.removeItem(config.local_userdata_key)
    dispatch(clearUser())
    dispatch(clearLogin())
  }
}

export default loginSlice.reducer
