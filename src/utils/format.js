// Helpers para mostrar datos (las fechas están en dates.js)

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
