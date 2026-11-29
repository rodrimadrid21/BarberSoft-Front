import useCrud from "./useCrud";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  changeAppointmentStatus,
  deleteAppointment,
} from "../api/AppointmentApi";

// ABM de turnos (useCrud) + cambio de estado, que en la API es un endpoint aparte
const useAppointments = () => {
  const crud = useCrud({
    getAll: getAppointments,
    create: createAppointment,
    update: updateAppointment,
    remove: deleteAppointment,
  });

  // El back devuelve el turno actualizado: se reemplaza en la lista
  const changeStatus = async (id, status) => {
    const updated = await changeAppointmentStatus(id, status);
    crud.setItems(crud.items.map((item) => (item.id === id ? updated : item)));
  };

  return { ...crud, changeStatus };
};

export default useAppointments;
