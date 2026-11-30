import { APPOINTMENT_STATUS_LABELS, APPOINTMENT_STATUS_COLORS } from "../../../constants/enums";
import { softBadge } from "../../../utils/format";
import "./AgendaItem.css";

// Fila compacta de la "Agenda de hoy": cliente y horario arriba, servicio y estado abajo
// (igual que las tarjetas de la Agenda)
const AgendaItem = ({ time, endTime, clientName, serviceName, status }) => {
  return (
    <div className="agenda-item">
      <div className="d-flex flex-wrap justify-content-between align-items-baseline column-gap-3">
        <h3 className="agenda-item__client">{clientName}</h3>
        <span className="agenda-item__time">
          {time} – {endTime}
        </span>
      </div>

      <div className="d-flex flex-wrap align-items-center gap-2">
        <span className="agenda-item__service">{serviceName}</span>
        <span className={softBadge(APPOINTMENT_STATUS_COLORS[status])}>
          {APPOINTMENT_STATUS_LABELS[status]}
        </span>
      </div>
    </div>
  );
};

export default AgendaItem;
