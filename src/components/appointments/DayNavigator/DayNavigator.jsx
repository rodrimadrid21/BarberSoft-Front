import { useRef } from "react";
import {
  addDays,
  formatLongDate,
  isToday,
  toDateInputValue,
  fromDateInputValue,
} from "../../../utils/dates";
import "./DayNavigator.css";

// El centro abre el calendario del navegador
const DayNavigator = ({ date, onChange }) => {
  const dateInputRef = useRef(null);
  const showingToday = isToday(date);

  const openCalendar = () => {
    // Si showPicker falla, se enfoca el input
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

        {/* Oculto: solo abre el calendario */}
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
