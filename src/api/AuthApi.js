import { apiRequest } from "./apiClient";

// Devuelve { user: { id, name, email, role }, token }
export const login = (email, password) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

// Perfil del usuario logueado: { name, email } → devuelve el usuario actualizado
export const updateMyProfile = (profile) =>
  apiRequest("/auth/me", {
    method: "PUT",
    body: JSON.stringify(profile),
  });

// { currentPassword, newPassword } (la nueva, mínimo 8 caracteres)
export const changeMyPassword = (passwords) =>
  apiRequest("/auth/me/password", {
    method: "PUT",
    body: JSON.stringify(passwords),
  });
