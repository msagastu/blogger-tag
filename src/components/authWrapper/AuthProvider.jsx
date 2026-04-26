import React, { useState } from "react";
import AuthContext from "./AuthContext";

export const AuthProvider = ({children}) => {

    // const [user, setUser] = useState(null); --> Used from Demo Video but changed to ensure persistence
    const [ user, setUser ] = useState(() => {
        const saveInfo = localStorage.getItem('blogUser');
        return saveInfo ? JSON.parse(saveInfo) : null;

    })

    const login = (username) => {
        const userData = {username }; 
        setUser({username});

        // save user information 
        localStorage.setItem('blogUser', JSON.stringify(userData));
    }

    const logout = () => {
        setUser(null)

        // clear out the memory bank
        localStorage.removeItem('blogUser')
    }

    return ( <AuthContext.Provider value ={{ user,login,logout }}>
        {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;