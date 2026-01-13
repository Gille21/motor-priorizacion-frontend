import { useEffect, useState } from 'react'
import { getSolicitudesPriorizadas } from './api/api'
import SolicitudForm from './components/SolicitudForm'
import SolicitudList from './components/SolicitudList'
import './styles/app.css'

function App() {
  const [solicitudes, setSolicitudes] = useState([])

  const cargar = async () => {
    const data = await getSolicitudesPriorizadas()
    setSolicitudes(data)
  }

  useEffect(() => {
    cargar()
  }, [])

  return (
    <div className="container">
      <header className="header-title">
        <h1>Motor de Priorización</h1>
        <p>Sistema inteligente de gestión de turnos</p>
      </header>
      <SolicitudForm onCreated={cargar} />
      <SolicitudList solicitudes={solicitudes} />
    </div>
  )
}

export default App
