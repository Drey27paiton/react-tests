import MyForm from "./MyForm";
import ProjectsList from "./ProjectsList";
import { useState } from "react";
import ParentComponent from "../ParentComponent";
import './proyectos.css'
import proyectoPng from '../../assets/proyecto.png'

export const ProyectosPage = () => {
    const [axiosData, setAxiosData] = useState('')
    const sendDataToParent = (data) => {
        setAxiosData(data)
    }
    return (
        <ParentComponent>
            <img src={proyectoPng} alt="Error al mostrar la imagen" width={200 + 'px'}/>
            <MyForm sendDataToParent={sendDataToParent}/>
            <ProjectsList data={axiosData}/>   
        </ParentComponent>
    )
}