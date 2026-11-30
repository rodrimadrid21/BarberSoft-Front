import { formatCompactPrice, formatPrice } from "../../../utils/format";
import { formatDayMonth, isToday } from "../../../utils/dates";
import "./DailyChart.css";

// Gráfico de barras hecho con CSS: una barra por día con lo cobrado.
// days: [{ date, total }]. El día que más cobró ocupa el 100% de la altura.
const DailyChart = ({ days }) => {
  const maxTotal = Math.max(...days.map((day) => day.total), 0);

  return (
    <div className="daily-chart">
      {days.map((day) => (
        <div className="daily-chart__column" key={day.date.toDateString()} title={formatPrice(day.total)}>
          <span className="daily-chart__value">{day.total > 0 ? formatCompactPrice(day.total) : ""}</span>
          <div className="daily-chart__bar-container">
            <div
              className={`daily-chart__bar ${isToday(day.date) ? "daily-chart__bar--today" : ""}`}
              style={{ height: `${maxTotal ? (day.total / maxTotal) * 100 : 0}%` }}
            />
          </div>
          <span className="daily-chart__label">{formatDayMonth(day.date)}</span>
        </div>
      ))}
    </div>
  );
};

export default DailyChart;
