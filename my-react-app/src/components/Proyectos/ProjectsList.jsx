import { useState, useEffect } from "react";
import { db } from "../../../firebase.js";
import { collection, doc, getDocs, deleteDoc, query, where } from "firebase/firestore";



const ProjectsList = ({ data }) => {
  const [proyectos, setProyectos] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchDoc = async () => {
      try {
        const proRef = collection(db, "proyectos");
        const q = query(proRef);
        const querySnapshot = await getDocs(q);
        if (isMounted) {
          const fetched = [];
          querySnapshot.forEach((d) => {
            fetched.push({ id: d.id, ...d.data() });
          });
          setProyectos(fetched);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchDoc();
    return () => { isMounted = false; };
  }, []);


  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "proyectos", id));
      console.log(`Proeycto eliminado con id: ${id}`);
      setProyectos((prev) => prev.filter((proj) => proj.id !== id));
    } catch (error) {
      console.error("Error al eliminar el documento:", error);
    }
  };

  return (
    <div className="proyectos-list">
      {proyectos.length > 0 ? (
        proyectos.map((p, index) => (
          <div key={index} className="proyecto">
              <h1>{p.nombre}</h1>
              <h2>{p.descripcion}</h2>
              {data.data &&
              <div className="jdata">
                <h2>{data.data.title}</h2>
                <h3>{data.data.body}</h3>
              </div>}
            <button onClick={() => handleDelete(p.id)}>Eliminar</button>
          </div>
        ))
      ) : (
        <h1>No hay proyectos en la lista.</h1>
      )}
    </div>
  );
};

export default ProjectsList;
