import useForm from "../../../hooks/useForm";
import { validateAppointment } from "../../../utils/validations";
import { toDateInputValue, addMinutes, formatTime } from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";

// end y totalAmount los calcula el back; barbers solo llega para Admin/SysAdmin
const AppointmentForm = ({ appointment, clients, services, barbers, defaultDate, onSubmit, onCancel }) => {
  const isEditing = Boolean(appointment);
  const needsBarber = Boolean(barbers);

  // start viene como "2026-12-20T10:00:00"
  const initialValues = isEditing
    ? {
        clientId: String(appointment.clientId),
        serviceId: String(appointment.serviceId),
        userId: String(appointment.userId),
        date: appointment.start.slice(0, 10),
        time: appointment.start.slice(11, 16),
      }
    : { clientId: "", serviceId: "", userId: "", date: defaultDate, time: "" };

  // Activos, más el que ya tenía el turno
  const availableServices = services.filter(
    (service) => service.isActive || service.id === appointment?.serviceId
  );

  const submitAppointment = (values) => {
    const appointmentData = {
      clientId: Number(values.clientId),
      serviceId: Number(values.serviceId),
      start: `${values.date}T${values.time}:00`,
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

  const selectedService = services.find((service) => service.id === Number(values.serviceId));
  const start = values.date && values.time ? `${values.date}T${values.time}` : "";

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

      <div className="row g-3">
        <div className="col-7">
          <label className="form-label" htmlFor="appointment-date">
            Día
          </label>
          <input
            className={`form-control ${errors.date ? "is-invalid" : ""}`}
            id="appointment-date"
            name="date"
            type="date"
            min={toDateInputValue(new Date())}
            value={values.date}
            onChange={handleChange}
          />
          {errors.date && <div className="invalid-feedback">{errors.date}</div>}
        </div>

        <div className="col-5">
          <label className="form-label" htmlFor="appointment-time">
            Hora
          </label>
          <input
            className={`form-control ${errors.time ? "is-invalid" : ""}`}
            id="appointment-time"
            name="time"
            type="time"
            value={values.time}
            onChange={handleChange}
          />
          {errors.time && <div className="invalid-feedback">{errors.time}</div>}
        </div>
      </div>

      {selectedService && start && (
        <p className="mb-0 text-body-secondary">
          Termina a las {formatTime(addMinutes(start, selectedService.durationInMinutes))} ·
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
