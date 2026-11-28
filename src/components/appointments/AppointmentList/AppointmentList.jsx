import AppointmentCard from "../AppointmentCard/AppointmentCard";

// getClientName / getServiceName vienen de la vista para mostrar nombres en vez de ids.
// El resto de las props (callbacks de los botones) se pasan tal cual a cada tarjeta.
// Solo usa utilidades de Bootstrap, por eso no tiene .css propio.
const AppointmentList = ({ appointments, getClientName, getServiceName, ...actions }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
          clientName={getClientName(appointment.clientId)}
          serviceName={getServiceName(appointment.serviceId)}
          {...actions}
        />
      ))}
    </div>
  );
};

export default AppointmentList;
