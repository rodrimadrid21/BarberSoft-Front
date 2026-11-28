import { apiRequest } from "./apiClient";

// VERIFICAR con el back: nombre del endpoint (asumido en singular como /client y /user)
const ENDPOINT = "/appointment";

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

export const deleteAppointment = (id) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
