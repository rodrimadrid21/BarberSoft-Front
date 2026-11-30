// Guarda la sesión (token + usuario) en el navegador.
// "Recordar sesión" → localStorage (queda al cerrar el navegador).
// Si no → sessionStorage (se borra al cerrar la pestaña).

export const saveSession = (token, user, remember) => {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem("token", token);
  storage.setItem("user", JSON.stringify(user));
};

export const getToken = () => localStorage.getItem("token") || sessionStorage.getItem("token");

export const getStoredUser = () => {
  const user = localStorage.getItem("user") || sessionStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const clearSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
};

// Actualiza el usuario guardado (ej. después de editar el perfil),
// en el mismo lugar donde está la sesión
export const updateStoredUser = (user) => {
  const storage = localStorage.getItem("token") ? localStorage : sessionStorage;
  storage.setItem("user", JSON.stringify(user));
};
