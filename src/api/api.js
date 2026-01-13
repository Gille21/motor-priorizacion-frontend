const API_URL = 'http://127.0.0.1:8000'

export async function getSolicitudesPriorizadas() {
  const response = await fetch(`${API_URL}/solicitudes/priorizadas`)
  return response.json()
}

export async function crearSolicitud(data) {
  const response = await fetch(`${API_URL}/solicitudes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  return response.json()
}
