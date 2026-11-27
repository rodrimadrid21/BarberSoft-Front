import useCrud from "./useCrud";
import { getClients, createClient, updateClient, deleteClient } from "../api/ClientApi";

// Expone { items, loading, error, addItem, editItem, removeItem } para clientes
const useClients = () =>
  useCrud({
    getAll: getClients,
    create: createClient,
    update: updateClient,
    remove: deleteClient,
  });

export default useClients;
