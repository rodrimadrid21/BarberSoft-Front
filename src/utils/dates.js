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

export const isSameDay = (dateA, dateB) =>
  new Date(dateA).toDateString() === new Date(dateB).toDateString();

// Días de lunes a domingo de la semana actual
export const getCurrentWeekDays = () => {
  const monday = new Date();
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  return [0, 1, 2, 3, 4, 5, 6].map((offset) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + offset);
    return day;
  });
};

// "LUN", "MAR"...
export const formatWeekday = (date) =>
  date.toLocaleDateString("es-AR", { weekday: "short" }).replace(".", "").toUpperCase();

// Date → "2026-12-20" (el formato que usa <input type="date">)
export const toDateInputValue = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// "2026-12-20" → Date a la medianoche local
// (new Date("2026-12-20") la interpretaría en UTC y podría caer el día anterior)
export const fromDateInputValue = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

// Mismo día, corrido "days" días (puede ser negativo)
export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

// "Domingo, 20 de diciembre"
export const formatLongDate = (date) => {
  const text = date.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// "20/12"
export const formatDayMonth = (date) =>
  date.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" });

// Lunes de la semana de "date", a la medianoche
export const startOfWeek = (date) => {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
};

export const startOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1);

// Último día del mes (el día 0 del mes siguiente)
export const endOfMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);

// Todos los días entre "from" y "to" (incluidos)
export const getDaysBetween = (from, to) => {
  const days = [];
  for (let day = new Date(from); day <= to; day = addDays(day, 1)) {
    days.push(day);
  }
  return days;
};

// Cuánto falta para un horario: "en 25 min" | "en 3 h" | "el dom 20-12"
export const formatTimeUntil = (dateTime) => {
  const minutes = Math.round((new Date(dateTime) - new Date()) / 60000);

  if (minutes < 60) return `en ${minutes} min`;
  if (minutes < 24 * 60) return `en ${Math.floor(minutes / 60)} h`;
  return `el ${formatDate(dateTime)}`;
};
