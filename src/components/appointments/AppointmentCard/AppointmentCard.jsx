import {
  APPOINTMENT_STATUS,
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_STATUS_COLORS,
} from "../../../constants/enums";
import { formatDate, formatTime } from "../../../utils/dates";
import { formatPrice } from "../../../utils/format";
import "./AppointmentCard.css";

// Los botones dependen del estado:
// Agendado → Iniciar / Cancelar / Editar · En curso → Completar / Cancelar
const AppointmentCard = ({
  appointment,
  clientName,
  serviceName,
  onChangeStatus,
  onCancel,
  onEdit,
  onDelete,
}) => {
  const { start, end, totalAmount, status } = appointment;

  const isScheduled = status === APPOINTMENT_STATUS.SCHEDULED;
  const isInProgress = status === APPOINTMENT_STATUS.IN_PROGRESS;

  return (
    <article className="item-card d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-3">
        <div className="appointment-card__time">
          <span className="appointment-card__date">{formatDate(start)}</span>
          <strong>{formatTime(start)}</strong>
        </div>

        <div>
          <h3 className="item-card__title">{clientName}</h3>

          <div className="item-card__detail d-flex flex-wrap align-items-center gap-3">
            <span>
              <i className="bi bi-scissors me-1" aria-hidden="true" />
              {serviceName}
            </span>
            <span>
              <i className="bi bi-clock me-1" aria-hidden="true" />
              hasta {formatTime(end)}
            </span>
            <span className="appointment-card__amount">{formatPrice(totalAmount)}</span>
            <span className={`badge rounded-pill text-bg-${APPOINTMENT_STATUS_COLORS[status]}`}>
              {APPOINTMENT_STATUS_LABELS[status]}
            </span>
          </div>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2">
        {isScheduled && (
          <button
            className="btn btn-sm btn-primary flex-fill"
            type="button"
            onClick={() => onChangeStatus(appointment, APPOINTMENT_STATUS.IN_PROGRESS)}
          >
            Iniciar
          </button>
        )}

        {isInProgress && (
          <button
            className="btn btn-sm btn-success flex-fill"
            type="button"
            onClick={() => onChangeStatus(appointment, APPOINTMENT_STATUS.COMPLETED)}
          >
            Completar
          </button>
        )}

        {isScheduled && (
          <button className="btn btn-sm btn-outline-light flex-fill" type="button" onClick={() => onEdit(appointment)}>
            Editar
          </button>
        )}

        {(isScheduled || isInProgress) && (
          <button className="btn btn-sm btn-outline-warning flex-fill" type="button" onClick={() => onCancel(appointment)}>
            Cancelar
          </button>
        )}

        <button className="btn btn-sm btn-outline-danger flex-fill" type="button" onClick={() => onDelete(appointment)}>
          Eliminar
        </button>
      </div>
    </article>
  );
};

export default AppointmentCard;
