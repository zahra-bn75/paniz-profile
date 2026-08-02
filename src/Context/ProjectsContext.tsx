import React, { createContext, useContext } from "react";
import type { Project } from "../types/project";
import { projects } from "../data/projects";

type ProjectsContextType = {
    projects : Project[];
}

const ProjectsContext = createContext<ProjectsContextType | null>(null)

export const ProjectsProvider = ({children}:{children:React.ReactNode}) =>{
    return(
        <ProjectsContext.Provider value={{projects}}>
            {children}
        </ProjectsContext.Provider>
    )
}

export const useProjects = ()=>{
    const context = useContext(ProjectsContext);
    if(!context){
        throw new Error("useProjects must be used inside ProjectsProvider")
    }
    return context
}