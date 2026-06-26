import { useState } from "react"
import ListaProductos from "./components/ListaProductos"
import FormularioProducto from "./components/FormularioProducto"

function App() {
  const [refresh, setRefresh] = useState(0)

  return (
    <>
      <ListaProductos key={refresh} />
      <FormularioProducto onAgregado={() => setRefresh((n) => n + 1)} />
    </>
  )
}

export default App
