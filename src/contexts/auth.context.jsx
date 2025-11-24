import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const useAuth = () => {
    const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
});

    const toggleUser = () => {
        const user = JSON.parse(localStorage.getItem("user"))
        setUser(user)
    }

    useEffect(() => {
        toggleUser()
        console.log("toggling user")
    }, [])

    return {user, toggleUser}
}