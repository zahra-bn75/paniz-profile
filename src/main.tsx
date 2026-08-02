import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { NavigationProvider } from "./Context/NavigationContext.tsx";
import { ProjectsProvider } from "./Context/ProjectsContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NavigationProvider>
      <ProjectsProvider>
        <App />
      </ProjectsProvider>
    </NavigationProvider>
  </StrictMode>,
);
