import { apiRequest } from "./apiClient";

const ENDPOINT = "/user";

export const getUsers = () => apiRequest(ENDPOINT);

export const getUserById = (id) => apiRequest(`${ENDPOINT}/${id}`);

export const createUser = (user) =>
  apiRequest(ENDPOINT, {
    method: "POST",
    body: JSON.stringify(user),
  });

export const updateUser = (id, user) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "PUT",
    body: JSON.stringify(user),
  });

export const deleteUser = (id) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
