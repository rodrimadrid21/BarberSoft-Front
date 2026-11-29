import { apiRequest } from "./apiClient";

// Devuelve { user: { id, name, email, role }, token }
export const login = (email, password) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
