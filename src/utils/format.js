// Badge semitransparente con borde
export const softBadge = (color) =>
  `badge rounded-pill bg-${color} bg-opacity-10 text-${color} border border-${color} border-opacity-25`;

// WhatsApp usa solo los dígitos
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

// 13000 → "$13k"
export const formatCompactPrice = (amount) =>
  amount >= 1000 ? `$${Math.round(amount / 1000)}k` : `$${Math.round(amount)}`;
