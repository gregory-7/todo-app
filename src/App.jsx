import { useState } from 'react'
import './App.css'
import StatusTareas from './components/statusTareas' // Importación agregada

function App() {
  const [tareas, setTareas] = useState([
    {
      id: 1,
      nombre: 'APRENDER REACT',
      estado: 'in-progress',
    },
    {
      id: 2,
      nombre: 'APRENDER PYTHON AUTOMAIZACION',
      estado: 'todo',
    },
    {
      id: 3,
      nombre: 'APRENDER CIBERSEGURIDAD',
      estado: 'done',
    },
  ])

  const [nuevaTarea, setNuevaTarea] = useState('')
    const registrarTarea = () => {
    if (nuevaTarea.trim() === '') {
      alert('Debes escribir el nombre de la tarea')
      return
    }
    setTareas([
      ...tareas,
      {
        id: tareas.length + 1,
        nombre: nuevaTarea,
        estado: 'todo',
      },
    ])
    setNuevaTarea('')
  }

// Funciones de Drag and Drop

const handleDragStart = (e, id) => {
  e.dataTransfer.setData('id', id)
}

const handleDragOver = (e) => {
  e.preventDefault()
}

const handleDrop = (e, newStatus) => {
  const id = e.dataTransfer.getData('id')
  setTareas(tareas.map(tarea => tarea.id === Number(id) ? { ...tarea, estado: newStatus } : tarea))

}



// ...existing code...
  return (
    <>
      <div>
        <h2>Nueva Tarea:</h2>
        <input
          type="text"
          value={nuevaTarea}
          onChange={e => setNuevaTarea(e.target.value)}
          placeholder="Escribe una tarea"
          style={{ width: '300px', 
          padding: '0.5rem', 
          borderRadius: '4px', 
          border: '1px solid #ccc', 
          marginRight: '0.5rem' }}
        />
        <button
          onClick={() => registrarTarea()}
          className='btn2'
        >Registrar nueva tarea</button>
      </div>
      <div>
        <h2>Lista de Tareas:</h2>
        <div 
        className='lista-tareas'
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
          }}
        >
          <StatusTareas 
          tareas={tareas} 
          status='todo' 
          color={'#f44336'} 
          handleDrop={handleDrop}
          handleDragOver={handleDragOver}
          handleDragStart={handleDragStart}
          />
          <StatusTareas 
          tareas={tareas} 
          status='in-progress' 
          color={'#ff9800'} 
          handleDrop={handleDrop}
          handleDragOver={handleDragOver}
          handleDragStart={handleDragStart}
          />
          <StatusTareas 
          tareas={tareas} 
          status='done' 
          color={'#4caf50'} 
          handleDrop={handleDrop}
          handleDragOver={handleDragOver}
          handleDragStart={handleDragStart}
          />

        </div>
      </div>
    </>
  )
}

export default App
