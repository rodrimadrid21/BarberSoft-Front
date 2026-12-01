import AppointmentCard from "../AppointmentCard/AppointmentCard";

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
