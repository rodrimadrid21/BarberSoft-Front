import "./PeriodSelector.css";

// Elegir el período del reporte: tres botones rápidos y un lugar fijo para un rango propio.
// En ese lugar se ve el botón "Elegir fechas" o, si está elegido, los dos campos de fecha:
// así el resto de la pantalla no se mueve.
const PRESETS = [
  { id: "week", label: "Esta semana" },
  { id: "month", label: "Este mes" },
  { id: "lastMonth", label: "Mes pasado" },
];

const PeriodSelector = ({ period, customFrom, customTo, onPeriodChange, onCustomChange }) => {
  return (
    <div className="d-flex flex-wrap align-items-center gap-2">
      <div className="btn-group" role="group" aria-label="Período del reporte">
        {PRESETS.map((option) => (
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

      <div className="period-selector__custom">
        {period === "custom" ? (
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
        ) : (
          <button className="btn btn-sm btn-outline-secondary w-100" type="button" onClick={() => onPeriodChange("custom")}>
            <i className="bi bi-calendar-range me-2" aria-hidden="true" />
            Elegir fechas
          </button>
        )}
      </div>
    </div>
  );
};

export default PeriodSelector;
