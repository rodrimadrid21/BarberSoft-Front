import { apiRequest } from "./apiClient";

// Devuelve { user, token }
export const login = (email, password) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const updateMyProfile = (profile) =>
  apiRequest("/auth/me", {
    method: "PUT",
    body: JSON.stringify(profile),
  });

export const changeMyPassword = (passwords) =>
  apiRequest("/auth/me/password", {
    method: "PUT",
    body: JSON.stringify(passwords),
  });
