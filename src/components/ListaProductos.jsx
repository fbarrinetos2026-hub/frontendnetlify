import { useState, useEffect } from "react"

function ListaProductos() {
  // Guarda la lista de prodcutos
  const [productos, setProductos] = useState([])

  useEffect(() => {
    // toma los productos de la api de rendir
    fetch(`${import.meta.env.VITE_API_URL}/api/productos`)
      .then((res) => res.json()) // convierte en jsonn
      .then((data) => setProductos(data)) // Guarda los datos
  }, [])

  return (
    <div>
      <h2>Lista de Productos</h2>

      <ul>
        {/* Muestra cada producto */}
        {productos.map((p) => (
          <li key={p.id}>
            {p.nombre} - ${p.precio}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaProductos