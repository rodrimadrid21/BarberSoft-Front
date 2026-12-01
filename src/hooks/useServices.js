import useCrud from "./useCrud";
import { getServices, createService, updateService, deleteService } from "../api/ServiceApi";

const useServices = () =>
  useCrud({
    getAll: getServices,
    create: createService,
    update: updateService,
    remove: deleteService,
  });

export default useServices;
