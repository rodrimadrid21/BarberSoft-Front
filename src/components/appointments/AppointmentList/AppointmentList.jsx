import AppointmentCard from "../AppointmentCard/AppointmentCard";

// getClientName / getServiceName / getBarberName vienen de la vista para mostrar
// nombres en vez de ids. El resto de las props se pasan tal cual a cada tarjeta.
// Solo usa utilidades de Bootstrap, por eso no tiene .css propio.
const AppointmentList = ({ appointments, getClientName, getServiceName, getBarberName, ...actions }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
          clientName={getClientName(appointment.clientId)}
          serviceName={getServiceName(appointment.serviceId)}
          barberName={getBarberName(appointment.userId)}
          {...actions}
        />
      ))}
    </div>
  );
};

export default AppointmentList;
