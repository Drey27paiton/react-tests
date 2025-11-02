import { createBrowserRouter } from "react-router";
import App from './App'
import { TareasPage } from "./components/Tareas/TareasPage";
import { ProyectosPage } from "./components/Proyectos/ProyectosPage";

const router = createBrowserRouter([
    {
        path: '/',
        Component: App 
    },
    {
        path: 'tareas',
        Component: TareasPage
    },
    {
        path: 'proyectos',
        Component: ProyectosPage
    }
])

export default router