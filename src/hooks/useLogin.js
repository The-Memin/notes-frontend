import { useState, useEffect } from "react";
import noteService from "../services/notes";
import loginService from "../services/login"

export default function useLogin(){
    const [user, setUser] = useState(null)
    const [loginErrorMessage, setLoginErrorMessage] = useState(null)

    const login = async (username, password) => {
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
        } catch {
            setLoginErrorMessage("Wrong credentials");
            setTimeout(() => {
                setLoginErrorMessage(null);
            }, 5000);
        }
    }
    useEffect(() => {
        const loggedUserJSON = window.localStorage.getItem('loggedNoteappUser')
        if (loggedUserJSON) {
            const user = JSON.parse(loggedUserJSON)
            setUser(user)
            noteService.setToken(user.token)
        }
    }, [])

    return{
        login,
        user,
        loginErrorMessage
    }
}