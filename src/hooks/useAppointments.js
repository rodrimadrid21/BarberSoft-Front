import useCrud from "./useCrud";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  changeAppointmentStatus,
  deleteAppointment,
} from "../api/AppointmentApi";

// El cambio de estado es un endpoint aparte
const useAppointments = () => {
  const crud = useCrud({
    getAll: getAppointments,
    create: createAppointment,
    update: updateAppointment,
    remove: deleteAppointment,
  });

  const changeStatus = async (id, status) => {
    const updated = await changeAppointmentStatus(id, status);
    crud.setItems(crud.items.map((item) => (item.id === id ? updated : item)));
  };

  return { ...crud, changeStatus };
};

export default useAppointments;
