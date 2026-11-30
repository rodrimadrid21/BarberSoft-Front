// Helpers para mostrar datos (las fechas están en dates.js)

// Clases de un badge "soft" de Bootstrap: fondo semitransparente, texto y borde del color.
// softBadge("success") → "badge rounded-pill bg-success bg-opacity-10 text-success ..."
export const softBadge = (color) =>
  `badge rounded-pill bg-${color} bg-opacity-10 text-${color} border border-${color} border-opacity-25`;

// "+54 9 11 5555-1234" → "https://wa.me/5491155551234" (WhatsApp usa solo los dígitos)
export const getWhatsAppLink = (phone) =>
  `https://wa.me/${phone
    .split("")
    .filter((char) => char >= "0" && char <= "9")
    .join("")}`;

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

// Montos cortos para gráficos: 900 → "$900" | 13000 → "$13k"
export const formatCompactPrice = (amount) =>
  amount >= 1000 ? `$${Math.round(amount / 1000)}k` : `$${Math.round(amount)}`;
