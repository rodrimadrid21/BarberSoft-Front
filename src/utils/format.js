// Helpers para mostrar datos. Todo el formateo de la app pasa por acá.

// "Juan Pérez" → "JP"
export const getInitials = (name) =>
  name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

// 9000 → "$9.000"
export const formatPrice = (price) => `$${Number(price).toLocaleString("es-AR")}`;

// ISO string → "27/11/2026"
export const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString("es-AR");

// ISO string → "16:30"
export const formatTime = (isoString) =>
  new Date(isoString).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
  });
