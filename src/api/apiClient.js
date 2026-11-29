import { getToken, clearSession } from "../utils/session";

// Único lugar con la URL del back, los headers comunes y el manejo de errores
const BASE_URL = "https://localhost:7284/api";

// Mensajes conocidos del back traducidos para mostrar al usuario
const BACK_ERROR_MESSAGES = {
  "Invalid credentials.": "Email o contraseña incorrectos.",
  "Username already exists.": "Ya existe un usuario con ese nombre.",
  "Email already exists.": "Ya existe un usuario con ese email.",
};

// Arma el mensaje de error a partir de la respuesta del back ({ message })
const getErrorMessage = async (response) => {
  try {
    const data = await response.json();
    const message = data.message || data.title;
    return BACK_ERROR_MESSAGES[message] || message || `Ocurrió un error (código ${response.status}).`;
  } catch {
    return `Ocurrió un error (código ${response.status}).`;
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

  if (response.status === 403) {
    throw new Error("No tenés permiso para hacer esta acción.");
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
