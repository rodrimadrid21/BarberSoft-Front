// Enums del back (C# sin valores explícitos → numerados desde 0).
// Si el back empieza a mandarlos como texto, solo hay que cambiar este archivo.

export const USER_ROLE = {
  BARBER: 0,
  ADMIN: 1,
  SYS_ADMIN: 2,
};

export const USER_ROLE_LABELS = {
  0: "Barbero",
  1: "Administrador",
  2: "Super administrador",
};

export const APPOINTMENT_STATUS = {
  SCHEDULED: 0,
  IN_PROGRESS: 1,
  COMPLETED: 2,
  CANCELLED: 3,
};

export const APPOINTMENT_STATUS_LABELS = {
  0: "Agendado",
  1: "En curso",
  2: "Completado",
  3: "Cancelado",
};

// Color del badge de Bootstrap para cada estado (clase text-bg-<color>)
export const APPOINTMENT_STATUS_COLORS = {
  0: "info",
  1: "warning",
  2: "success",
  3: "secondary",
};
