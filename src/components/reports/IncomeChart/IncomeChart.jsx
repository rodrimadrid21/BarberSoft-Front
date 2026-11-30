import { formatCompactPrice, formatPrice } from "../../../utils/format";
import "./IncomeChart.css";

// Gráfico de barras hecho con CSS con lo cobrado (por día o por semana).
// bars: [{ key, label, sublabel?, total, isCurrent }]. La barra más alta ocupa el 100%.
// Si llega onBarClick, cada barra es un botón (ej. tocar una semana para verla por día).
const IncomeChart = ({ bars, onBarClick }) => {
  const maxTotal = Math.max(...bars.map((bar) => bar.total), 0);

  const renderBar = (bar) => (
    <>
      <span className="income-chart__value">{bar.total > 0 ? formatCompactPrice(bar.total) : ""}</span>
      <div className="income-chart__bar-container">
        <div
          className={`income-chart__bar ${bar.isCurrent ? "income-chart__bar--current" : ""}`}
          style={{ height: `${maxTotal ? (bar.total / maxTotal) * 100 : 0}%` }}
        />
      </div>
      <span className="income-chart__label">{bar.label}</span>
      {bar.sublabel && <span className="income-chart__label">{bar.sublabel}</span>}
    </>
  );

  return (
    <div className="income-chart">
      {bars.map((bar) =>
        onBarClick ? (
          <button
            key={bar.key}
            className="income-chart__column income-chart__column--clickable"
            type="button"
            title={`${formatPrice(bar.total)} · Ver estos días`}
            onClick={() => onBarClick(bar)}
          >
            {renderBar(bar)}
          </button>
        ) : (
          <div key={bar.key} className="income-chart__column" title={formatPrice(bar.total)}>
            {renderBar(bar)}
          </div>
        )
      )}
    </div>
  );
};

export default IncomeChart;
