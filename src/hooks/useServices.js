import useCrud from "./useCrud";
import { getServices, createService, updateService, deleteService } from "../api/ServiceApi";

// Expone { items, loading, error, addItem, editItem, removeItem } para servicios
const useServices = () =>
  useCrud({
    getAll: getServices,
    create: createService,
    update: updateService,
    remove: deleteService,
  });

export default useServices;
