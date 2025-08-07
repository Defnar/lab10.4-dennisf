import { useState } from "react";
import { AuthContext } from "./context";

export default function AppProviders({children}) {

    const [authToken, setAuthToken] = useState(false);


    const login = () => {
        setAuthToken(true);
    }
    
    const logout = () => {
        setAuthToken(false);
    }

    const authContextValues = {
        authToken,
        login,
        logout
    }


    return (
        <AuthContext.Provider value={authContextValues}>
            {children}
        </AuthContext.Provider>
    )
}