import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link } from 'react-router'

function App() {

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h2>Daniel Reyes (Iplacex)</h2>
      <p>En este proyecto tuvimos que usar react y diversas librerias para crear dos diferentes CRUD</p>
      <h2>Paginas:</h2>
      <div className="paginas">
        <Link to='/tareas' className="list-item">Tareas</Link>
        <Link to='/proyectos' className="list-item">Proyectos</Link>
      </div>

      
    </>
  )
}

export default App
