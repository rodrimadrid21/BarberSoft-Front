import { APPOINTMENT_STATUS_LABELS, APPOINTMENT_STATUS_COLORS } from "../../../constants/enums";
import "./AgendaItem.css";

// Fila compacta de la "Agenda de hoy" del dashboard
const AgendaItem = ({ time, clientName, serviceName, status }) => {
  return (
    <div className="agenda-item">
      <div className="agenda-item__time">{time}</div>

      <div className="agenda-item__info">
        <h3>{clientName}</h3>
        <p>{serviceName}</p>
      </div>

      <span className={`badge rounded-pill text-bg-${APPOINTMENT_STATUS_COLORS[status]}`}>
        {APPOINTMENT_STATUS_LABELS[status]}
      </span>
    </div>
  );
};

export default AgendaItem;
