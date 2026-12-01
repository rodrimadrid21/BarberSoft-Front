import useCrud from "./useCrud";
import { getClients, createClient, updateClient, deleteClient } from "../api/ClientApi";

const useClients = () =>
  useCrud({
    getAll: getClients,
    create: createClient,
    update: updateClient,
    remove: deleteClient,
  });

export default useClients;
