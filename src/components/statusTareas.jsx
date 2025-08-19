export default function StatusTareas({ tareas, status, color, handleDrop, handleDragOver, handleDragStart }) {
  const tareasFiltradas = tareas.filter((tarea) => tarea.estado === status)
  return (
    <div
      onDrop={(e) => handleDrop(e, status)}
      onDragOver={handleDragOver}
      style={
        {
          backgroundColor: '#666666',
          border: '1px solid #eee',
          borderRadius: '10px',
          padding: '12px',
          minHeight: '300px',
        }
    }>
      <p
      style={{
        fontWeight: 'bold',
        fontSize: '20px',
        marginBottom: '12px',
        textTransform: 'uppercase',
        borderRadius: '5px',
        background: color,
        padding: '8px 12px',
        margin: '0 0 12px 0',
      }}>{status}</p>
      {tareasFiltradas.length === 0 ? (
        <p>No hay tareas en este estado.</p>
      ) : (
        tareasFiltradas.map((tarea) => (
          <div 
          draggable
            onDragStart={(e) => handleDragStart(e, tarea.id)}
            key={tarea.id}
            style={{
              background: '#dbd7d7',
              border: '1px solid #eee',
              borderRadius: '5px',
              padding: '12px',
              marginBottom: '12px',
            }}
          >
            <span
            style={{
              fontWeight: 'bold',
              fontSize: '16px',
            }}>{tarea.nombre}</span>
            <p>Status: {tarea.estado}</p>
          </div>
        ))
      )}
    </div>
  )
}