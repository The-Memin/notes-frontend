import { useState, useEffect } from 'react';

const useUser = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleUsernameChange = (u) => {
        setUsername(u)
    }

    const handlePasswordChange = (p) => {
        setPassword(p)
    }

    return {
        username,
        password,
        handlePasswordChange,
        handleUsernameChange,
    }
}

export default useUser