// Elegir el período del reporte: botones rápidos o un rango propio (desde / hasta).
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const PERIODS = [
  { id: "week", label: "Esta semana" },
  { id: "month", label: "Este mes" },
  { id: "lastMonth", label: "Mes pasado" },
  { id: "custom", label: "Elegir fechas" },
];

const PeriodSelector = ({ period, customFrom, customTo, onPeriodChange, onCustomChange }) => {
  return (
    <div className="d-flex flex-column flex-md-row align-items-md-center gap-2">
      <div className="btn-group flex-wrap" role="group" aria-label="Período del reporte">
        {PERIODS.map((option) => (
          <button
            key={option.id}
            className={`btn btn-sm ${period === option.id ? "btn-primary" : "btn-outline-secondary"}`}
            type="button"
            onClick={() => onPeriodChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {period === "custom" && (
        <div className="d-flex align-items-center gap-2">
          <input
            className="form-control form-control-sm"
            type="date"
            aria-label="Desde"
            value={customFrom}
            max={customTo}
            onChange={(event) => onCustomChange(event.target.value, customTo)}
          />
          <span className="text-body-secondary">a</span>
          <input
            className="form-control form-control-sm"
            type="date"
            aria-label="Hasta"
            value={customTo}
            min={customFrom}
            onChange={(event) => onCustomChange(customFrom, event.target.value)}
          />
        </div>
      )}
    </div>
  );
};

export default PeriodSelector;
