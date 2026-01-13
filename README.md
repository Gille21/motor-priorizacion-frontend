# Motor de Reglas de Priorización – Frontend

Este proyecto corresponde al frontend del sistema de priorización de solicitudes desarrollado como prueba técnica. La aplicación permite crear solicitudes y visualizar el orden de atención calculado dinámicamente por el backend, según reglas de negocio establecidas.

## 🚀 Tecnologías utilizadas
* **React**
* **JavaScript (ES6+)**
* **Vite**
* **CSS puro** (sin frameworks externos)

## 🧩 Funcionalidades
* **Formulario para crear solicitudes:**
    * Tipo de solicitud (Incidente, Requerimiento, Consulta)
    * Prioridad manual
    * Usuario solicitante
* **Visualización de solicitudes:** Listado ordenado por la prioridad calculada dinámicamente.
* **Formateo de fechas:** Mejora la lectura de la creación de cada registro.
* **Interfaz limpia:** Diseño simple enfocado en la usabilidad.

## 🧠 Enfoque de diseño
El frontend ha sido diseñado bajo el principio de **separación de responsabilidades**:
1. **Sin lógica de negocio:** Toda la priorización se delega exclusivamente al backend.
2. **Rol del Frontend:** Se limita a capturar datos del usuario, consumir la API REST y presentar la información procesada.
3. **Mantenibilidad:** Esta arquitectura asegura un bajo acoplamiento, facilitando cambios futuros en las reglas de negocio sin afectar la interfaz.

## ▶️ Cómo ejecutar el proyecto

1. **Instalar dependencias**
   ```bash
    npm install
    ```

2. **Ejecutar la aplicación**
   ```bash
    npm run dev
    ```

3. **Acceder desde el navegador Por defecto, la aplicación se ejecuta en:**
    http://localhost:5173

## 🔗 Dependencia del Backend
Este frontend consume el backend desarrollado en **Python con FastAPI**. Antes de usar la aplicación, asegúrate de que el backend esté ejecutándose correctamente.

**Repositorio del backend:** `motor-priorizacion-backend`

## 📌 Notas finales
Este proyecto fue desarrollado con el objetivo de demostrar:

* **Consumo correcto de APIs REST.**
* **Separación de responsabilidades** (Client-Server).
* **Claridad en la estructura del código.**
* **Buenas prácticas** en proyectos frontend simples.