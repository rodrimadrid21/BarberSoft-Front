import {
  APPOINTMENT_STATUS,
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_STATUS_COLORS,
} from "../../../constants/enums";
import { formatDate, formatTime } from "../../../utils/dates";
import { formatPrice, softBadge } from "../../../utils/format";
import "./AppointmentCard.css";

// Los botones siguen las reglas del back:
// - "En curso" es automático (no hay botón Iniciar).
// - Completar (= cobrar): en curso, o agendado cuyo horario ya empezó.
// - Editar: agendado. Cancelar: agendado o en curso.
// - Eliminar: solo Admin/SysAdmin (canDelete), y si está cancelado o todavía no empezó.
// El día solo se muestra con showDate (cuando la búsqueda trae turnos de varios días).
const AppointmentCard = ({
  appointment,
  clientName,
  serviceName,
  barberName,
  showDate,
  canDelete,
  onComplete,
  onCancel,
  onEdit,
  onDelete,
}) => {
  const { start, end, totalAmount, status } = appointment;

  const hasStarted = new Date(start) <= new Date();
  const isScheduled = status === APPOINTMENT_STATUS.SCHEDULED;
  const isInProgress = status === APPOINTMENT_STATUS.IN_PROGRESS;
  const isCancelled = status === APPOINTMENT_STATUS.CANCELLED;

  const showComplete = isInProgress || (isScheduled && hasStarted);
  const showDelete = canDelete && (isCancelled || (isScheduled && !hasStarted));

  return (
    <article className="card card-body item-card d-flex flex-column flex-lg-row align-items-lg-center gap-3">
      <div className="flex-fill">
        <div className="d-flex flex-wrap align-items-baseline justify-content-between column-gap-3">
          <h3 className="item-card__title">{clientName}</h3>
          <span className="appointment-card__time">
            {showDate && <span className="appointment-card__date">{formatDate(start)} · </span>}
            {formatTime(start)} – {formatTime(end)}
          </span>
        </div>

        <div className="item-card__detail d-flex flex-wrap align-items-center gap-3">
          <span>
            <i className="bi bi-scissors me-1" aria-hidden="true" />
            {serviceName}
          </span>
          <span>
            <i className="bi bi-person-badge me-1" aria-hidden="true" />
            {barberName}
          </span>
          <span className="appointment-card__amount">{formatPrice(totalAmount)}</span>
          <span className={softBadge(APPOINTMENT_STATUS_COLORS[status])}>
            {APPOINTMENT_STATUS_LABELS[status]}
          </span>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2">
        {showComplete && (
          <button className="btn btn-sm btn-success flex-fill text-nowrap" type="button" onClick={() => onComplete(appointment)}>
            <i className="bi bi-check2-circle me-1" aria-hidden="true" />
            Completar
          </button>
        )}

        {isScheduled && !hasStarted && (
          <button className="btn btn-sm btn-outline-secondary flex-fill text-nowrap" type="button" onClick={() => onEdit(appointment)}>
            <i className="bi bi-pencil me-1" aria-hidden="true" />
            Editar
          </button>
        )}

        {(isScheduled || isInProgress) && (
          <button className="btn btn-sm btn-outline-warning flex-fill text-nowrap" type="button" onClick={() => onCancel(appointment)}>
            <i className="bi bi-x-circle me-1" aria-hidden="true" />
            Cancelar
          </button>
        )}

        {showDelete && (
          <button className="btn btn-sm btn-outline-danger flex-fill text-nowrap" type="button" onClick={() => onDelete(appointment)}>
            <i className="bi bi-trash me-1" aria-hidden="true" />
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
};

export default AppointmentCard;
