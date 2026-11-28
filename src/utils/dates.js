// Helpers de fechas. Todas las fechas del back (start/end) pasan por acá.
// Se trabaja en hora local y se manda al back sin zona horaria
// ("2026-11-27T16:30:00"), así el turno se guarda con la hora que eligió el usuario.

const pad = (number) => String(number).padStart(2, "0");

// Date → "2026-11-27T16:30" (el formato que usa <input type="datetime-local">)
export const toDateTimeInputValue = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;

// "2026-11-27T16:30" + 45 → "2026-11-27T17:15:00"
export const addMinutes = (dateTime, minutes) => {
  const date = new Date(dateTime);
  date.setMinutes(date.getMinutes() + minutes);
  return `${toDateTimeInputValue(date)}:00`;
};

export const isToday = (dateTime) => new Date(dateTime).toDateString() === new Date().toDateString();

// "jue 27/11"
export const formatDate = (dateTime) =>
  new Date(dateTime).toLocaleDateString("es-AR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });

// "16:30"
export const formatTime = (dateTime) =>
  new Date(dateTime).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
