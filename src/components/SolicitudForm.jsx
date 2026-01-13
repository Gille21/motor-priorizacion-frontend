import { useState } from 'react'
import { crearSolicitud } from '../api/api'
import '../styles/form.css'

function SolicitudForm({ onCreated }) {
    const [tipo, setTipo] = useState('INCIDENTE')
    const [prioridadManual, setPrioridadManual] = useState(1)
    const [usuario, setUsuario] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        await crearSolicitud({ tipo, prioridad_manual: Number(prioridadManual), usuario })
        setUsuario('')
        onCreated()
    }

    return (
        <section className="form-section">
            <h2 className="section-subtitle">Nueva Solicitud</h2>
            <form className="modern-form-horizontal" onSubmit={handleSubmit}>
                
                <div className="form-group">
                    <label>Tipo de solicitud</label>
                    <select value={tipo} onChange={e => setTipo(e.target.value)}>
                        <option value="INCIDENTE">🚨 Incidente</option>
                        <option value="REQUERIMIENTO">🛠️ Requerimiento</option>
                        <option value="CONSULTA">🔍 Consulta</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Prioridad (1-5)</label>
                    <input 
                        type="number" 
                        min="1" 
                        max="5" 
                        value={prioridadManual} 
                        onChange={e => setPrioridadManual(e.target.value)} 
                    />
                </div>

                <div className="form-group">
                    <label>Usuario solicitante</label>
                    <input 
                        type="text" 
                        placeholder="Ej: Nombre completo" 
                        value={usuario} 
                        onChange={e => setUsuario(e.target.value)} 
                        required 
                    />
                </div>

                <div className="form-button-container">
                    <button type="submit" className="btn-proteccion">Registrar</button>
                </div>

            </form>
        </section>
    )
}

export default SolicitudForm