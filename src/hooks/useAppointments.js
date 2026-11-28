import useCrud from "./useCrud";
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../api/AppointmentApi";

// Expone { items, loading, error, addItem, editItem, removeItem } para turnos
const useAppointments = () =>
  useCrud({
    getAll: getAppointments,
    create: createAppointment,
    update: updateAppointment,
    remove: deleteAppointment,
  });

export default useAppointments;
