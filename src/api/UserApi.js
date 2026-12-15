import { apiRequest } from "./apiClient";
import { USER_ROLE } from "../constants/enums";

const ENDPOINT = "/user";

export const getUsers = () => apiRequest(ENDPOINT);

export const getUserById = (id) => apiRequest(`${ENDPOINT}/${id}`);

// Sin role, el back crea un barbero
export const createUser = ({ role, ...user }) =>
  apiRequest(ENDPOINT, {
    method: "POST",
    body: JSON.stringify(role === USER_ROLE.BARBER ? user : { ...user, role }),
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
