import SimpleReactValidator from "simple-react-validator"
import { useRef, useState } from "react"
import { doc, setDoc } from "firebase/firestore"
import {db} from '../../../firebase.js'
import './tareas.css'
import axios from "axios"


const TareasForm = ({sendDataToParent}) => {
    const [nombre, setNombre] = useState("")
    const [fecha, setFecha] = useState("")
    const validator = useRef(new SimpleReactValidator())
    const endpoint = 'https://jsonplaceholder.typicode.com/posts/2'


    const handleSubmit = (e) => {
        e.preventDefault()
        if (validator.current.allValid){
            alert("Documento creado")
            setDoc(doc(db, 'tareas', nombre + '__ID'), {'nombre':nombre, 'fecha':fecha})
        }
        else{
            validator.current.showMessages()
        }
    }

    const handleChange = (e) => {
        const {name, value} = e.target
        if (name === 'nombre')
            setNombre(value)
        else{
            setFecha(value)
        }
    }

    const fetchData = () => {
         axios.get(endpoint)
        .then(response => {
            sendDataToParent(response)
        })
    }

    return (
        <>
        <form action="" onSubmit={handleSubmit} className="tareas-form">
            <label htmlFor="nombre">Nombre: </label>
            <input 
            type="text" 
            value={nombre} 
            onChange={handleChange}
            onBlur={() => {validator.current.showMessageFor('nombre')}}
            className="form__field" placeholder="Nombre" name="nombre" id='name' required
            />
            {validator.current.message('nombre', nombre, 'required')}
            <label htmlFor="nombre">Fecha</label>
            <input 
            type="date" 
            name="fecha" 
            id="" 
            onChange={handleChange}
            onBlur={()=>{validator.current.showMessageFor('nombre')}}
            />
            {validator.current.message('fecha', fecha, 'required')}
            <input type="submit" value="Crear" onClick={fetchData}/>
        </form>

        </>
    )
}

export default TareasForm;