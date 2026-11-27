// Helpers para mostrar datos. Todo el formateo de la app pasa por acá.

// "Juan Pérez" → "JP"
export const getInitials = (name) =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

// 9000 → "$9.000" | 5500.5 → "$5.500,50"
export const formatPrice = (price) => {
  const number = Number(price);
  const decimals = Number.isInteger(number) ? 0 : 2;

  return `$${number.toLocaleString("es-AR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: 2,
  })}`;
};

// ISO string → "27/11/2026"
export const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString("es-AR");

// ISO string → "16:30"
export const formatTime = (isoString) =>
  new Date(isoString).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
  });
