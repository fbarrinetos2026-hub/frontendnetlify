import { useState } from "react"

function FormularioProducto({ onAgregado }) {
  // Guarda el nombre
  const [nombre, setNombre] = useState("")
  const [precio, setPrecio] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    // Envía el producto a la API
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/productos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre,
        precio: Number(precio),
      }),
    })
    // Obtiene la respuesta
    const data = await response.json()
    onAgregado()
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Campo para el nombre y luego el precio */}
      <input value={nombre}onChange={(e) => setNombre(e.target.value)}/>
      <input value={precio} onChange={(e) => setPrecio(e.target.value)}/>
      <button>Guardra</button>
    </form>
  )
}

export default FormularioProducto