import { APPOINTMENT_STATUS_LABELS, APPOINTMENT_STATUS_COLORS } from "../../../constants/enums";
import { formatDate, formatTime } from "../../../utils/dates";
import { formatPrice, softBadge } from "../../../utils/format";
import "./NextAppointment.css";

// Panel con el próximo turno agendado (o un mensaje si no hay)
const NextAppointment = ({ appointment, clientName, serviceName }) => {
  if (!appointment) {
    return (
      <article className="card card-body dashboard-panel">
        <p className="panel-label">Próximo turno</p>
        <p className="next-appointment__empty">No hay turnos próximos agendados.</p>
      </article>
    );
  }

  const { start, end, totalAmount, status } = appointment;
  const durationInMinutes = Math.round((new Date(end) - new Date(start)) / 60000);

  return (
    <article className="card card-body dashboard-panel">
      <p className="panel-label">Próximo turno · {formatDate(start)}</p>

      <div className="next-appointment__content">
        <div>
          <p className="next-appointment__time">{formatTime(start)}</p>
          <h2 className="next-appointment__client">{clientName}</h2>
          <span className={softBadge(APPOINTMENT_STATUS_COLORS[status])}>
            {APPOINTMENT_STATUS_LABELS[status]}
          </span>
        </div>

        <div className="next-appointment__details">
          <div>
            <span>Duración</span>
            <strong>{durationInMinutes} min</strong>
          </div>
          <div>
            <span>Servicio</span>
            <strong>{serviceName}</strong>
          </div>
          <div>
            <span>Monto</span>
            <strong>{formatPrice(totalAmount)}</strong>
          </div>
        </div>
      </div>
    </article>
  );
};

export default NextAppointment;
