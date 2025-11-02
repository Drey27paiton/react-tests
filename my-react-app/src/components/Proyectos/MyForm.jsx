import { useState, useRef } from "react"
import SimpleReactValidator from 'simple-react-validator';
import axios from 'axios'
import {db} from '../../../firebase.js'
import {doc, setDoc} from 'firebase/firestore'

const endpoint = 'https://jsonplaceholder.typicode.com/posts/1'

const MyForm = ({sendDataToParent}) => {
    const validator = useRef(new SimpleReactValidator())
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [response, setResponse] = useState('')
    const handleChange = (e) =>{
        const {name, value} = e.target
        if (name==='nombre'){
            setNombre(value)
        }else if(name == 'descripcion'){
            setDescripcion(value)
        }
    }
    const handleSubmit = (e) =>{
        e.preventDefault()
        if (validator.current.allValid()){
            alert('Nuevo proyecto ' + nombre + ' el cual se trata de: ' + descripcion)
            setDoc(doc(db, 'proyectos', nombre+descripcion[3]), {
                nombre:nombre,
                descripcion:descripcion
            })
            sendDataToParent(response)
        }else{
            validator.current.showMessages()
        }
    }

    const fetchData = () => {
        axios.get(endpoint).then(
            response => {
                console.log("Datos recibidos:" + response.status)
                setResponse(response)
            }
        )
    }
    return (
        <>
            <form onSubmit={handleSubmit}  className="proyectos-form">
                <label htmlFor="">Nombre del proyecto:
                    <input 
                    type="text" 
                    name="nombre" 
                    value={nombre} 
                    onChange={handleChange}
                    onBlur={()=>validator.current.showMessageFor('nombre')}
                    className="form__field" placeholder="Nombre"
                    /> 
                    {validator.current.message('nombre', nombre, 'required')}
                </label>
                
                <label htmlFor="">Descripcion:
                    <input 
                    type="text" 
                    name="descripcion" 
                    value={descripcion} 
                    onChange={handleChange}
                    onBlur={()=>validator.current.showMessageFor('descripcion')}
                    className="form__field" placeholder="Descripcion" required
                    />
                    {validator.current.message('descripcion', descripcion, 'min:10')}
                </label>
                <input type="submit" value="Enviar" onClick={fetchData} />
            </form>
        </>
    )
}
export default MyForm