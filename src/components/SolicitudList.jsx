import '../styles/list.css'

function formatFecha(fechaISO) {
    if (!fechaISO) return "-"
    const date = new Date(fechaISO)
    const pad = (n) => n.toString().padStart(2, '0')
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function SolicitudList({ solicitudes }) {
    return (
        <div className="list-section">
            <div className="list-top-bar">
                <h2 className="section-subtitle">Solicitudes Priorizadas</h2>
                <div className="total-badge">
                    Total: <strong>{solicitudes.length}</strong>
                </div>
            </div>

            <div className="table-container">
                {/* Header de la tabla */}
                <div className="table-header">
                    <span className="col-tipo">Tipo</span>
                    <span className="col-user">Usuario</span>
                    <span className="col-fecha">Fecha de creación</span>
                    <span className="col-prio">Prioridad</span>
                </div>

                {/* Filas */}
                <div className="table-body">
                    {solicitudes.map((s) => (
                        <div className="table-row" key={s.id}>
                            <div className="col-tipo">
                                <span className={`badge ${s.tipo}`}>{s.tipo}</span>
                            </div>
                            <div className="col-user"><strong>{s.usuario}</strong></div>
                            <div className="col-fecha">{formatFecha(s.fecha_creacion)}</div>
                            <div className="col-prio">
                                <span className="prio-number">{s.prioridad_calculada}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SolicitudList