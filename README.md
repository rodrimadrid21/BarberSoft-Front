# BarberSoft (front)

App web para gestionar una barbería: turnos, clientes, servicios y usuarios.
Hecha con React + JavaScript, Vite, React Router y Bootstrap.

## Cómo levantarlo

```bash
npm install
npm run dev     # servidor de desarrollo
npm run build   # build de producción
npm run lint    # revisa el código con ESLint
```

El back (ASP.NET) tiene que estar corriendo en `https://localhost:7284`.
La URL se cambia en un solo lugar: `src/api/apiClient.js`.

## Estructura

```
src/
  api/         una función por operación contra el back (listar, obtener, crear, editar, borrar)
  context/     sesión: AuthContext + AuthProvider (usuario logueado, login, logout, perfil)
  hooks/       custom hooks: useFetch, useForm, useCrud y uno por entidad (useClients, ...)
  constants/   enums del back (roles y estados del turno) con sus etiquetas
  utils/       helpers de fechas, formato y validaciones de formularios
  components/  un componente por carpeta (.jsx + .css), agrupados por entidad
    common/        Modal, ConfirmModal y DataState (cargando / error / vacío)
    layout/        MainLayout y Sidebar
    appointments/  agenda de turnos (navegación por día)
    reports/       reportes del período (calculados a partir de los turnos)
    settings/      configuración: mi perfil y cambiar contraseña
    clients/  services/  users/  dashboard/  login/
  index.css    variables de colores y estilos compartidos (personalización de Bootstrap)
```

Cada entidad sigue el mismo patrón: `XView` (la ruta) → `XList` → `XCard`, más `XForm`
dentro de un `Modal` para alta y edición, y `ConfirmModal` para la baja.
