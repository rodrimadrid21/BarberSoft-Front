import { apiRequest } from "./apiClient";
import { USER_ROLE } from "../constants/enums";

const ENDPOINT = "/user";

export const getUsers = () => apiRequest(ENDPOINT);

export const getUserById = (id) => apiRequest(`${ENDPOINT}/${id}`);

// Un barbero se crea en POST /user (sin rol).
// Un Admin o SysAdmin, en POST /user/privileged con el rol (solo lo puede hacer un SysAdmin).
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
