import { useRef } from "react";
import {
  addDays,
  formatLongDate,
  isToday,
  toDateInputValue,
  fromDateInputValue,
} from "../../../utils/dates";
import "./DayNavigator.css";

// Navegación por día de la agenda: ‹ Domingo, 20 de diciembre ›
// Tocando el centro se abre el calendario del navegador (<input type="date">),
// que en el celular es el selector nativo del sistema.
const DayNavigator = ({ date, onChange }) => {
  const dateInputRef = useRef(null);
  const showingToday = isToday(date);

  const openCalendar = () => {
    // showPicker abre el calendario; si el navegador no lo soporta o no lo permite,
    // se enfoca el input como alternativa
    try {
      dateInputRef.current.showPicker();
    } catch {
      dateInputRef.current.focus();
    }
  };

  const handlePickDate = (event) => {
    if (event.target.value) {
      onChange(fromDateInputValue(event.target.value));
    }
  };

  return (
    <div className="day-navigator d-flex align-items-center gap-2">
      <div className="day-navigator__box d-flex align-items-center flex-fill">
        <button
          className="btn btn-sm day-navigator__arrow"
          type="button"
          aria-label="Día anterior"
          onClick={() => onChange(addDays(date, -1))}
        >
          <i className="bi bi-chevron-left" aria-hidden="true" />
        </button>

        <button className="day-navigator__current flex-fill" type="button" onClick={openCalendar}>
          <span className="day-navigator__label">
            {formatLongDate(date)}
            <i className="bi bi-chevron-down ms-1" aria-hidden="true" />
          </span>
          {showingToday && <span className="day-navigator__today">Hoy</span>}
        </button>

        {/* Input oculto: solo sirve para abrir el calendario y leer el día elegido */}
        <input
          ref={dateInputRef}
          className="day-navigator__input"
          type="date"
          tabIndex={-1}
          aria-hidden="true"
          value={toDateInputValue(date)}
          onChange={handlePickDate}
        />

        <button
          className="btn btn-sm day-navigator__arrow"
          type="button"
          aria-label="Día siguiente"
          onClick={() => onChange(addDays(date, 1))}
        >
          <i className="bi bi-chevron-right" aria-hidden="true" />
        </button>
      </div>

      {!showingToday && (
        <button className="btn btn-outline-secondary" type="button" onClick={() => onChange(new Date())}>
          Hoy
        </button>
      )}
    </div>
  );
};

export default DayNavigator;
