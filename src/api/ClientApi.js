import { apiRequest } from "./apiClient";

const ENDPOINT = "/client";

export const getClients = () => apiRequest(ENDPOINT);

export const getClientById = (id) => apiRequest(`${ENDPOINT}/${id}`);

export const createClient = (client) =>
  apiRequest(ENDPOINT, {
    method: "POST",
    body: JSON.stringify(client),
  });

export const updateClient = (id, client) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "PUT",
    body: JSON.stringify(client),
  });

export const deleteClient = (id) =>
  apiRequest(`${ENDPOINT}/${id}`, {
    method: "DELETE",
  });
