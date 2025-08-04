const LoginForm = ({ onLogin, username, password, onChangeUsername, onChangePassword }) => {
    return (
        <form onSubmit={onLogin}>
            <div>
            username
            <input
                type="text"
                value={username}
                name="Username"
                onChange={({ target }) => onChangeUsername(target.value)}
            />
            </div>
            <div>
            password
            <input
                type="password"
                value={password}
                name="Password"
                onChange={({ target }) => onChangePassword(target.value)}
            />
            </div>
            <button type="submit">login</button>
        </form>
    )
}

export default LoginForm