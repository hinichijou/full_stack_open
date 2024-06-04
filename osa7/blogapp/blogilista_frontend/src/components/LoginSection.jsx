import Input from './Input'

const LoginSection = ({
  handleLogin,
  username,
  handleNameChange,
  password,
  handlePasswordChange,
}) => {
  return (
    <div>
      <form onSubmit={handleLogin}>
        <Input
          header={'username'}
          type={'text'}
          value={username}
          name={'Username'}
          handleChange={handleNameChange}
        />
        <Input
          header={'password'}
          type={'password'}
          value={password}
          name={'Password'}
          handleChange={handlePasswordChange}
        />
        <button type="submit">login</button>
      </form>
    </div>
  )
}

LoginSection.displayName = 'LoginSection'

export default LoginSection
