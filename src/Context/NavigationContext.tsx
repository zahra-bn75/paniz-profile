import React, { createContext, useContext, useState } from "react";

type NavigationContextType = {
    activeItem : string | undefined;
    setActiveItem : (item:string)=>void;
};

const NavigationContext = createContext<NavigationContextType | null>(null)

export const NavigationProvider = ({children}:{children:React.ReactNode})=>{
    const[activeItem, setActiveItem] = useState<string>();

    return(
        <NavigationContext.Provider value={{activeItem, setActiveItem}}>
            {children}
        </NavigationContext.Provider>
    )
}

export const useActiveSection =()=>{
    const context = useContext(NavigationContext)
    if(!context){
        throw new Error('useActiveSection must be use inside NavigationProvider')
    }
    return context;
}