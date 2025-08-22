import useUser from '../hooks/useUser'
import PropTypes from 'prop-types'

const LoginForm = ({ login }) => {
  const {
    username,
    password,
    handlePasswordChange,
    handleUsernameChange
  } = useUser()
  const onLogin = async (e) => {
    e.preventDefault()
    await login(username, password)
    handlePasswordChange('')
    handleUsernameChange('')
  }
  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={onLogin}>
        <div>
          username
          <input
            value={username}
            onChange={({ target }) => handleUsernameChange(target.value)}
          />
        </div>
        <div>
          password
          <input
            type="password"
            value={password}
            onChange={({ target }) => handlePasswordChange(target.value)}
          />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

LoginForm.propTypes = {
  login: PropTypes.func.isRequired
}

export default LoginForm