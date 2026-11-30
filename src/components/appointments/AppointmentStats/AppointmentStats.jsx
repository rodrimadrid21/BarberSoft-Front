import { APPOINTMENT_STATUS } from "../../../constants/enums";
import { isToday } from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";

// Números de resumen de la agenda. Todo se calcula a partir de la lista
// (estado derivado). Cada número es una .card de Bootstrap.
const AppointmentStats = ({ appointments, unavailable }) => {
  const countByStatus = (status) => appointments.filter((item) => item.status === status).length;

  const totalEarned = appointments
    .filter((item) => item.status === APPOINTMENT_STATUS.COMPLETED)
    .reduce((total, item) => total + item.totalAmount, 0);

  const stats = [
    { label: "Turnos de hoy", value: appointments.filter((item) => isToday(item.start)).length },
    { label: "Agendados", value: countByStatus(APPOINTMENT_STATUS.SCHEDULED) },
    { label: "Completados", value: countByStatus(APPOINTMENT_STATUS.COMPLETED) },
    { label: "Cobrado", value: formatPrice(totalEarned) },
  ];

  return (
    <div className="row g-3 mb-4">
      {stats.map((stat) => (
        <div className="col-6 col-lg-3" key={stat.label}>
          <article className="card card-body h-100 p-4">
            <p className="stat-card__label">{stat.label}</p>
            <h2 className="stat-card__value">{unavailable ? "—" : stat.value}</h2>
          </article>
        </div>
      ))}
    </div>
  );
};

export default AppointmentStats;
