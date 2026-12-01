# BarberSoft (front)

App web para gestionar una barbería: turnos, clientes, servicios y usuarios.
Hecha con React + JavaScript, Vite, React Router y Bootstrap.

## Funcionalidades

- **Inicio:** turnos del día, el turno en curso o el próximo, y lo cobrado en la semana.
- **Agenda:** turnos por día, búsqueda por cliente, alta, reprogramación, cancelación y cobro al completar.
- **Clientes, servicios y usuarios:** alta, edición y baja con búsqueda (link directo a WhatsApp del cliente).
- **Reportes:** lo cobrado por día o por semana y rankings de servicios, barberos y clientes según el período.
- **Configuración:** editar mi perfil y cambiar la contraseña.

## Roles

| Rol | Puede |
|---|---|
| **Barber** | Ver y gestionar sus propios turnos, agendar turnos para clientes, ver servicios y sus reportes |
| **Admin** | Todo lo del barbero sobre todos los turnos, gestionar clientes, servicios y barberos |
| **SysAdmin** | Todo, incluida la gestión de Admins y otros SysAdmins |

## Cómo levantarlo

Requisitos: Node 20.19 o superior y el back (ASP.NET) corriendo en `https://localhost:7284`.

```bash
npm install
npm run dev     # servidor de desarrollo (http://localhost:5173)
npm run build   # build de producción
npm run lint    # revisa el código con ESLint
```

- La URL del back se cambia en un solo lugar: `src/api/apiClient.js`.
- Si el navegador no confía en el certificado HTTPS del back, el front no puede conectarse:
  correr `dotnet dev-certs https --trust` una vez.
- El primer usuario (SysAdmin) se crea desde el back:
  `dotnet run --project BarberSoft --no-launch-profile -- init-sysadmin`.

## Estructura

```
src/
  api/         una función por operación contra el back (listar, obtener, crear, editar, borrar)
  assets/      imágenes
  context/     sesión: AuthContext + AuthProvider (usuario logueado, login, logout, perfil)
  hooks/       custom hooks: useFetch, useForm, useCrud y uno por entidad (useClients, ...)
  constants/   enums del back (roles y estados del turno) con sus etiquetas
  utils/       helpers de fechas, formato y validaciones de formularios
  components/  un componente por carpeta (.jsx + .css), agrupados por entidad
    common/        Modal, ConfirmModal y DataState (cargando / error / vacío)
    layout/        MainLayout, Sidebar y ProtectedRoute (rutas que requieren sesión)
    appointments/  agenda de turnos (navegación por día)
    reports/       reportes del período (calculados a partir de los turnos)
    settings/      configuración: mi perfil y cambiar contraseña
    clients/  services/  users/  dashboard/  login/
  index.css    variables de colores y estilos compartidos (personalización de Bootstrap)
```

Cada entidad sigue el mismo patrón: `XView` (la ruta) → `XList` → `XCard`, más `XForm`
dentro de un `Modal` para alta y edición, y `ConfirmModal` para la baja.
