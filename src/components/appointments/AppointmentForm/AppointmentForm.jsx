import useForm from "../../../hooks/useForm";
import { validateAppointment } from "../../../utils/validations";
import { APPOINTMENT_STATUS } from "../../../constants/enums";
import { toDateTimeInputValue, addMinutes, formatTime } from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";

const EMPTY_APPOINTMENT = { clientId: "", serviceId: "", start: "" };

// Alta y edición de turnos. El fin y el monto no se cargan a mano:
// salen del servicio elegido (start + duración, precio).
// VERIFICAR con el back: si los calcula él, se pueden dejar de mandar.
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const AppointmentForm = ({ appointment, clients, services, onSubmit, onCancel }) => {
  const isEditing = Boolean(appointment);

  // Los selects y el input de fecha trabajan con texto
  const initialValues = isEditing
    ? {
        clientId: String(appointment.clientId),
        serviceId: String(appointment.serviceId),
        start: toDateTimeInputValue(new Date(appointment.start)),
      }
    : EMPTY_APPOINTMENT;

  // Turno nuevo: solo servicios activos. Edición: también el que ya tenía el turno.
  const availableServices = services.filter(
    (service) => service.isActive || service.id === appointment?.serviceId
  );

  const submitAppointment = (values) => {
    const service = services.find((item) => item.id === Number(values.serviceId));
    const keepsService = isEditing && service.id === appointment.serviceId;

    return onSubmit({
      clientId: Number(values.clientId),
      serviceId: service.id,
      start: `${values.start}:00`,
      end: addMinutes(values.start, service.durationInMinutes),
      // Si no se cambió el servicio se respeta el monto original del turno
      totalAmount: keepsService ? appointment.totalAmount : service.price,
      status: isEditing ? appointment.status : APPOINTMENT_STATUS.SCHEDULED,
    });
  };

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    initialValues,
    (formValues) => validateAppointment(formValues, isEditing),
    submitAppointment
  );

  // Resumen calculado (estado derivado) para que se vea antes de guardar
  const selectedService = services.find((service) => service.id === Number(values.serviceId));
  const shownTotal =
    isEditing && selectedService?.id === appointment.serviceId
      ? appointment.totalAmount
      : selectedService?.price;

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="form-label" htmlFor="appointment-client">
          Cliente
        </label>
        <select
          className={`form-select ${errors.clientId ? "is-invalid" : ""}`}
          id="appointment-client"
          name="clientId"
          value={values.clientId}
          onChange={handleChange}
        >
          <option value="" disabled>
            Elegí un cliente
          </option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
        {errors.clientId && <div className="invalid-feedback">{errors.clientId}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="appointment-service">
          Servicio
        </label>
        <select
          className={`form-select ${errors.serviceId ? "is-invalid" : ""}`}
          id="appointment-service"
          name="serviceId"
          value={values.serviceId}
          onChange={handleChange}
        >
          <option value="" disabled>
            Elegí un servicio
          </option>
          {availableServices.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} · {service.durationInMinutes} min · {formatPrice(service.price)}
            </option>
          ))}
        </select>
        {errors.serviceId && <div className="invalid-feedback">{errors.serviceId}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="appointment-start">
          Fecha y hora
        </label>
        <input
          className={`form-control ${errors.start ? "is-invalid" : ""}`}
          id="appointment-start"
          name="start"
          type="datetime-local"
          min={isEditing ? undefined : toDateTimeInputValue(new Date())}
          value={values.start}
          onChange={handleChange}
        />
        {errors.start && <div className="invalid-feedback">{errors.start}</div>}
      </div>

      {selectedService && values.start && (
        <p className="mb-0 text-body-secondary">
          Termina a las {formatTime(addMinutes(values.start, selectedService.durationInMinutes))} ·
          Total {formatPrice(shownTotal)}
        </p>
      )}

      {errors.general && (
        <div className="alert alert-danger mb-0" role="alert">
          {errors.general}
        </div>
      )}

      <div className="d-flex justify-content-end gap-2 mt-2">
        <button className="btn btn-outline-secondary" type="button" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          {isEditing ? "Guardar cambios" : "Agendar turno"}
        </button>
      </div>
    </form>
  );
};

export default AppointmentForm;
