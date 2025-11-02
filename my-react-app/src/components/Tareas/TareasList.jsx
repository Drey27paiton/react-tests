import { useEffect, useState } from "react"
import { doc, getDocs, query, collection, deleteDoc } from "firebase/firestore"
import {db} from '../../../firebase.js'
export const TareasList = ({data}) => {
    const [tareas, setTareas] = useState([])
    let h = true
    const tcollection = collection(db, 'tareas')
    useEffect(()=>{
        let is_mounted = true
        const fetchData = async() =>{
            try {
                const q = query(tcollection)
                const tareasSnapshot = await getDocs(q)
                if (is_mounted){
                    const fetched = []
                    tareasSnapshot.forEach((doc)=>{
                        fetched.push({id: doc.id, ...doc.data()})
                    })
                    console.log(fetched)

                    setTareas(fetched)

                }
            } catch (error) {
                console.log(error)
            }
            
        }
    fetchData();
    return ()=>{is_mounted=false};
    },
    ['']
    )

    const handleDelete = async (id) => {
        await deleteDoc(doc(db, 'tareas', id))
        setTareas((prev) => prev.filter((tar) => tar.id !== id))
    }
        return (
            <div className="tareas-list">
                {tareas ? tareas.map((tarea, index)=>(
                    <div className="tarea" key={index}>
                        <h1>{tarea.nombre}</h1>
                        <h2>{tarea.fecha}</h2>
                        <button onClick={() => {handleDelete(tarea.id)}}>Eliminar</button>
                        { data.data &&
                        <div className="jdata">
                            <h2>{data.data.title}</h2>
                            <h3>{data.data.body}</h3>
                        </div>}
                    </div>
                ))
                :
                <h1>No hay Tareas</h1>
            }
            </div>
        )
}