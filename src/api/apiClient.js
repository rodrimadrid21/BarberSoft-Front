// Único lugar con la URL del back y los headers comunes
const BASE_URL = "https://localhost:7284/api";

// Intenta leer el mensaje de error que manda el back ({ message } o { title })
const getErrorMessage = async (response) => {
  try {
    const data = await response.json();
    return data.message || data.title || `Error ${response.status}`;
  } catch {
    return `Error ${response.status}`;
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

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
