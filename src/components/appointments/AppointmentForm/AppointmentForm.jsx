import useForm from "../../../hooks/useForm";
import { validateAppointment } from "../../../utils/validations";
import { toDateTimeInputValue, addMinutes, formatTime } from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";

// Alta y reprogramación de turnos. El fin y el monto los calcula el back a
// partir del servicio; acá solo se muestran como resumen antes de guardar.
// "barbers" llega solo si agenda un Admin o SysAdmin: ahí hay que elegir el barbero
// (si agenda un barbero, el back le asigna el turno a él mismo).
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const AppointmentForm = ({ appointment, clients, services, barbers, onSubmit, onCancel }) => {
  const isEditing = Boolean(appointment);
  const needsBarber = Boolean(barbers);

  // Los selects y el input de fecha trabajan con texto
  const initialValues = isEditing
    ? {
        clientId: String(appointment.clientId),
        serviceId: String(appointment.serviceId),
        userId: String(appointment.userId),
        start: toDateTimeInputValue(new Date(appointment.start)),
      }
    : { clientId: "", serviceId: "", userId: "", start: "" };

  // Solo servicios activos (en edición también el que ya tenía el turno)
  const availableServices = services.filter(
    (service) => service.isActive || service.id === appointment?.serviceId
  );

  const submitAppointment = (values) => {
    const appointmentData = {
      clientId: Number(values.clientId),
      serviceId: Number(values.serviceId),
      start: `${values.start}:00`,
    };

    return onSubmit(
      needsBarber ? { ...appointmentData, userId: Number(values.userId) } : appointmentData
    );
  };

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    initialValues,
    (formValues) => validateAppointment(formValues, needsBarber),
    submitAppointment
  );

  // Resumen calculado igual que en el back (estado derivado)
  const selectedService = services.find((service) => service.id === Number(values.serviceId));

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
              {client.name} · {client.phone}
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

      {needsBarber && (
        <div>
          <label className="form-label" htmlFor="appointment-barber">
            Barbero
          </label>
          <select
            className={`form-select ${errors.userId ? "is-invalid" : ""}`}
            id="appointment-barber"
            name="userId"
            value={values.userId}
            onChange={handleChange}
          >
            <option value="" disabled>
              Elegí un barbero
            </option>
            {barbers.map((barber) => (
              <option key={barber.id} value={barber.id}>
                {barber.name}
              </option>
            ))}
          </select>
          {errors.userId && <div className="invalid-feedback">{errors.userId}</div>}
        </div>
      )}

      <div>
        <label className="form-label" htmlFor="appointment-start">
          Fecha y hora
        </label>
        <input
          className={`form-control ${errors.start ? "is-invalid" : ""}`}
          id="appointment-start"
          name="start"
          type="datetime-local"
          min={toDateTimeInputValue(new Date())}
          value={values.start}
          onChange={handleChange}
        />
        {errors.start && <div className="invalid-feedback">{errors.start}</div>}
      </div>

      {selectedService && values.start && (
        <p className="mb-0 text-body-secondary">
          Termina a las {formatTime(addMinutes(values.start, selectedService.durationInMinutes))} ·
          Total {formatPrice(selectedService.price)}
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
