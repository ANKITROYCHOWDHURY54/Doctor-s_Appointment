import { createContext, useState } from "react";
import { doctors } from "../../assets/assets";
export const AppContext = createContext()

const AppContextProvider = (props) => {
    const [token, setToken] = useState(true) // Default to true for demo as before, but now global

    const currencySymbol = '$'

    const value = {
        doctors,
        currencySymbol,
        token,
        setToken
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;