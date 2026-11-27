import { apiRequest } from "./apiClient";

const ENDPOINT = "/services";

export const getServices = () => apiRequest(ENDPOINT);

export const getServiceById = (id) => apiRequest(`${ENDPOINT}/${id}`);

export const createService = (service) =>
  apiRequest(ENDPOINT, {
    method: "POST",
    body: JSON.stringify(service),
  });

export const updateService = (id, service) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "PUT",
    body: JSON.stringify(service),
  });

export const deleteService = (id) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
