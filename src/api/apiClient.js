import { getToken, clearSession } from "../utils/session";

// Única puerta hacia el back: URL, token y errores
const BASE_URL = "https://localhost:7284/api";

// Mensajes del back traducidos
const BACK_ERROR_MESSAGES = {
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
  "Client not found.": "El cliente no existe.",
  "The client has appointments and cannot be deleted.": "El cliente tiene turnos y no se puede eliminar.",
  "Service not found.": "El servicio no existe.",
  "A service with that name already exists.": "Ya existe un servicio con ese nombre.",
  "The service does not exist or is inactive.": "El servicio no existe o está inactivo.",
  "The service has appointments and cannot be deleted. Deactivate it instead.":
    "El servicio tiene turnos: desactivalo en lugar de eliminarlo.",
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
  // Trae los estados en el texto: no se puede buscar exacto
  if (message?.startsWith("Cannot change the appointment status")) {
    return "No se puede cambiar el estado del turno.";
  }

  return BACK_ERROR_MESSAGES[message] || message;
};

const getErrorMessage = async (response) => {
  try {
    const data = await response.json();
    return translateMessage(data.message || data.title) || `Ocurrió un error (código ${response.status}).`;
  } catch {
    // El 403 de [Authorize] llega sin cuerpo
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
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });
  } catch {
    // Sin conexión con el back
    throw new Error("No se pudo conectar con el servidor.");
  }

  // Token vencido o inválido
  if (response.status === 401 && endpoint !== "/auth/login") {
    clearSession();
    window.location.href = "/login";
    throw new Error("La sesión venció. Volvé a ingresar.");
  }

  if (!response.ok) {
    const message = await getErrorMessage(response);
    throw new Error(message);
  }

  // 204 no trae cuerpo
  if (response.status === 204) {
    return null;
  }

  return response.json();
};
