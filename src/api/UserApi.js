import { apiRequest } from "./apiClient";
import { USER_ROLE } from "../constants/enums";

const ENDPOINT = "/user";

export const getUsers = () => apiRequest(ENDPOINT);

export const getUserById = (id) => apiRequest(`${ENDPOINT}/${id}`);

// Barber → /user; Admin o SysAdmin → /user/privileged
export const createUser = ({ role, ...user }) =>
  role === USER_ROLE.BARBER
    ? apiRequest(ENDPOINT, {
        method: "POST",
        body: JSON.stringify(user),
      })
    : apiRequest(`${ENDPOINT}/privileged`, {
        method: "POST",
        body: JSON.stringify({ ...user, role }),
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
