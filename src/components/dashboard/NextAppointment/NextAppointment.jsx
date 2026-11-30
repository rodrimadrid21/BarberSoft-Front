import { APPOINTMENT_STATUS_LABELS, APPOINTMENT_STATUS_COLORS } from "../../../constants/enums";
import { formatTime, formatTimeUntil } from "../../../utils/dates";
import { formatPrice, softBadge } from "../../../utils/format";
import "./NextAppointment.css";

// Panel "Ahora mismo": si hay un turno en curso lo muestra con el botón para completarlo (cobrar);
// si no, muestra el próximo turno y cuánto falta.
const NextAppointment = ({ appointment, isNow, clientName, serviceName, actionError, onComplete }) => {
  if (!appointment) {
    return (
      <article className="card card-body p-3 p-md-4">
        <p className="panel__label">Ahora mismo</p>
        <p className="next-appointment__empty">No hay turnos en curso ni próximos.</p>
      </article>
    );
  }

  const { start, end, totalAmount, status } = appointment;

  return (
    <article className={`card card-body p-3 p-md-4 ${isNow ? "next-appointment--now" : ""}`}>
      <p className="panel__label">{isNow ? "Ahora mismo" : `Próximo turno · ${formatTimeUntil(start)}`}</p>

      <div className="d-flex flex-wrap justify-content-between align-items-baseline column-gap-3">
        <h2 className="next-appointment__client">{clientName}</h2>
        <span className="next-appointment__time">
          {formatTime(start)} – {formatTime(end)}
        </span>
      </div>

      <div className="d-flex flex-wrap align-items-center gap-2 mt-1">
        <span className="next-appointment__detail">{serviceName}</span>
        <span className="next-appointment__amount">{formatPrice(totalAmount)}</span>
        <span className={softBadge(APPOINTMENT_STATUS_COLORS[status])}>
          {APPOINTMENT_STATUS_LABELS[status]}
        </span>
      </div>

      {actionError && (
        <div className="alert alert-danger py-2 mt-3 mb-0" role="alert">
          {actionError}
        </div>
      )}

      {isNow && (
        <button className="btn btn-success btn-sm mt-3 align-self-start" type="button" onClick={() => onComplete(appointment)}>
          <i className="bi bi-check2-circle me-1" aria-hidden="true" />
          Completar y cobrar
        </button>
      )}
    </article>
  );
};

export default NextAppointment;
