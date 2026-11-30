import { APPOINTMENT_STATUS } from "../../../constants/enums";
import { getCurrentWeekDays, isSameDay, isToday, formatWeekday } from "../../../utils/dates";
import { formatPrice, formatCompactPrice } from "../../../utils/format";
import "./WeeklyBilling.css";

// Lo cobrado en la semana (turnos completados), con una barra por día y su monto arriba.
// Todo se calcula a partir de la lista de turnos (estado derivado).
const WeeklyBilling = ({ appointments }) => {
  const completed = appointments.filter((item) => item.status === APPOINTMENT_STATUS.COMPLETED);

  const days = getCurrentWeekDays().map((date) => ({
    date,
    total: completed
      .filter((item) => isSameDay(item.start, date))
      .reduce((sum, item) => sum + item.totalAmount, 0),
  }));

  const weekTotal = days.reduce((sum, day) => sum + day.total, 0);
  // El día que más cobró ocupa el 100% de la altura
  const maxTotal = Math.max(...days.map((day) => day.total));

  return (
    <article className="card card-body p-3 p-md-4 weekly-billing">
      <p className="panel__label">Cobrado esta semana</p>
      <h2 className="weekly-billing__total">{formatPrice(weekTotal)}</h2>

      <div className="weekly-billing__bars">
        {days.map((day) => (
          <div className="weekly-billing__column" key={day.date.toDateString()} title={formatPrice(day.total)}>
            <span className="weekly-billing__value">{day.total > 0 ? formatCompactPrice(day.total) : ""}</span>
            <div className="weekly-billing__bar-container">
              <div
                className={`weekly-billing__bar ${isToday(day.date) ? "weekly-billing__bar--today" : ""}`}
                style={{ height: `${maxTotal ? (day.total / maxTotal) * 100 : 0}%` }}
              />
            </div>
            <span>{formatWeekday(day.date)}</span>
          </div>
        ))}
      </div>
    </article>
  );
};

export default WeeklyBilling;
