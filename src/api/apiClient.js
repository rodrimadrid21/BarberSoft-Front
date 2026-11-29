import { getToken, clearSession } from "../utils/session";

// Único lugar con la URL del back, los headers comunes y el manejo de errores
const BASE_URL = "https://localhost:7284/api";

// Mensajes conocidos del back traducidos para mostrar al usuario
const BACK_ERROR_MESSAGES = {
  // Sesión y usuarios
  "Invalid credentials.": "Email o contraseña incorrectos.",
  "Username already exists.": "Ya existe un usuario con ese nombre.",
  "Email already exists.": "Ya existe un usuario con ese email.",
  "The role must be Admin or SysAdmin.": "El rol debe ser Administrador o Super administrador.",
  "An Admin can only update Barber accounts.": "Un administrador solo puede editar barberos.",
  "An Admin can only delete Barber accounts.": "Un administrador solo puede eliminar barberos.",
  "The last SysAdmin account cannot be deleted.": "No se puede eliminar el último super administrador.",
  "The user has appointments assigned and cannot be deleted.":
    "El usuario tiene turnos asignados y no se puede eliminar.",
  "You are not allowed to view this user.": "No tenés permiso para ver este usuario.",
  "User not found.": "El usuario no existe.",
  "Name cannot be blank.": "El nombre no puede estar vacío.",
  "Could not change the password. Check your current password.":
    "No se pudo cambiar la contraseña. Revisá la contraseña actual.",
  // Clientes y servicios
  "Client not found.": "El cliente no existe.",
  "The client has appointments and cannot be deleted.": "El cliente tiene turnos y no se puede eliminar.",
  "Service not found.": "El servicio no existe.",
  "A service with that name already exists.": "Ya existe un servicio con ese nombre.",
  "The service does not exist or is inactive.": "El servicio no existe o está inactivo.",
  "The service has appointments and cannot be deleted. Deactivate it instead.":
    "El servicio tiene turnos: desactivalo en lugar de eliminarlo.",
  // Turnos
  "Appointment not found.": "El turno no existe.",
  "Appointments cannot be booked in the past.": "El turno no puede ser en el pasado.",
  "The barber already has an appointment at that time.": "El barbero ya tiene un turno en ese horario.",
  "The barber (userId) is required.": "Elegí un barbero.",
  "The assigned user must have the Barber role.": "El usuario asignado debe ser barbero.",
  "Only scheduled appointments can be rescheduled.": "Solo se pueden reprogramar turnos agendados.",
  "An appointment cannot be completed before it starts.":
    "El turno no se puede completar antes de que empiece.",
  "The in-progress status is set automatically during the appointment time.":
    "\"En curso\" se asigna solo durante el horario del turno.",
  "Only cancelled appointments or scheduled ones that have not started can be deleted.":
    "Solo se pueden eliminar turnos cancelados o agendados que no empezaron.",
};

const translateMessage = (message) => {
  // Este mensaje trae los estados en el medio ("from X to Y"), no se puede buscar exacto
  if (message?.startsWith("Cannot change the appointment status")) {
    return "No se puede cambiar el estado del turno.";
  }

  return BACK_ERROR_MESSAGES[message] || message;
};

// Arma el mensaje de error a partir de la respuesta del back ({ message })
const getErrorMessage = async (response) => {
  try {
    const data = await response.json();
    return translateMessage(data.message || data.title) || `Ocurrió un error (código ${response.status}).`;
  } catch {
    // 403 de [Authorize(Roles)] llega sin cuerpo
    return response.status === 403
      ? "No tenés permiso para hacer esta acción."
      : `Ocurrió un error (código ${response.status}).`;
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  let response;

  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        // Todos los endpoints (salvo el login) piden el token
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });
  } catch {
    // fetch solo falla así cuando no hay conexión con el back
    throw new Error("No se pudo conectar con el servidor.");
  }

  // Token vencido (dura 1 hora) o inválido: se cierra la sesión y se vuelve al login
  if (response.status === 401 && endpoint !== "/auth/login") {
    clearSession();
    window.location.href = "/login";
    throw new Error("La sesión venció. Volvé a ingresar.");
  }

  if (!response.ok) {
    const message = await getErrorMessage(response);
    throw new Error(message);
  }

  // 204 No Content (por ejemplo, un DELETE) no trae cuerpo
  if (response.status === 204) {
    return null;
  }

  return response.json();
};
