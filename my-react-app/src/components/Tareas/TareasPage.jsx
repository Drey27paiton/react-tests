import TareasForm from "./TareasForm";
import { TareasList } from "./TareasList";
import ParentComponent from "../ParentComponent";
import tareaPng from '../../assets/tarea.png'
import { useState } from "react";

export const TareasPage = () => {
    const [axiosData, setAxiosData] = useState('')
    const sendDataToParent = (data) => {
        setAxiosData(data)
    }
    return (
        <ParentComponent>
            <img src={tareaPng} alt="No se escontro la imagen" width={200 + 'px'}/>
            <div className="content" style={{margin:30 + 'px'}}>
                <TareasForm sendDataToParent={sendDataToParent} />
                <TareasList data={axiosData} />
            </div>
        </ParentComponent>
    )
}