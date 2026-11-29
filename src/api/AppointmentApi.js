import { apiRequest } from "./apiClient";

const ENDPOINT = "/appointments";

export const getAppointments = () => apiRequest(ENDPOINT);

export const getAppointmentById = (id) => apiRequest(`${ENDPOINT}/${id}`);

export const createAppointment = (appointment) =>
  apiRequest(ENDPOINT, {
    method: "POST",
    body: JSON.stringify(appointment),
  });

export const updateAppointment = (id, appointment) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "PUT",
    body: JSON.stringify(appointment),
  });

// Completar (= cobrar) o cancelar. "En curso" lo pone el back solo.
export const changeAppointmentStatus = (id, status) =>
  apiRequest(`${ENDPOINT}/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });

export const deleteAppointment = (id) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
