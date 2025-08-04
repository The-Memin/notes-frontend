import loginService from '../services/login'
import { useState, useEffect } from 'react';
import noteService from '../services/notes';

const useUser = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState(null);
    const [loginErrorMessage, setLoginErrorMessage] = useState(null)

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
        const user = await loginService.login({
            username,
            password,
        });

        window.localStorage.setItem(
            'loggedNoteappUser', JSON.stringify(user)
        )
        noteService.setToken(user.token)
        setUser(user);
        setUsername("");
        setPassword("");
        } catch {
            setLoginErrorMessage("Wrong credentials");
            setTimeout(() => {
                setLoginErrorMessage(null);
            }, 5000);
        }
    };

    const handleUsernameChange = (u) => {
        setUsername(u)
    }

    const handlePasswordChange = (p) => {
        setPassword(p)
    }

    useEffect(() => {
        const loggedUserJSON = window.localStorage.getItem('loggedNoteappUser')
        if (loggedUserJSON) {
            const user = JSON.parse(loggedUserJSON)
            setUser(user)
            noteService.setToken(user.token)
        }
    }, [])
    
    return {
        username,
        password,
        loginErrorMessage,
        handleLogin,
        handlePasswordChange,
        handleUsernameChange,
        user
    }
}

export default useUser