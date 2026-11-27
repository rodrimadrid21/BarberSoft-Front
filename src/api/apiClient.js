// Único lugar con la URL del back, los headers comunes y el manejo de errores
const BASE_URL = "https://localhost:7284/api";

// Mensajes conocidos del back traducidos para mostrar al usuario
const BACK_ERROR_MESSAGES = {
  "Username already exists.": "Ya existe un usuario con ese nombre.",
  "Email already exists.": "Ya existe un usuario con ese email.",
};

// Arma el mensaje de error a partir de la respuesta ({ message } o { title })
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
  let response;

  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    // fetch solo falla así cuando no hay conexión con el back
    throw new Error("No se pudo conectar con el servidor.");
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
