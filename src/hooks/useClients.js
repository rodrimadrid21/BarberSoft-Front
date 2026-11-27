import useFetch from "./useFetch";
import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
} from "../api/ClientApi";

// Todo lo que la app necesita de los clientes.
// Si una operación falla, el error se propaga para que la vista lo muestre.
const useClients = () => {
  const { data: clients, setData: setClients, loading, error } = useFetch(getClients);

  const addClient = async (client) => {
    const newClient = await createClient(client);
    setClients([...clients, newClient]);
  };

  const editClient = async (id, client) => {
    const updatedClient = await updateClient(id, client);
    setClients(clients.map((item) => (item.id === id ? updatedClient : item)));
  };

  const removeClient = async (id) => {
    await deleteClient(id);
    setClients(clients.filter((item) => item.id !== id));
  };

  return { clients, loading, error, addClient, editClient, removeClient };
};

export default useClients;
