// Enums del back. En el JSON viajan como texto ("Barber", "Scheduled", ...).

export const USER_ROLE = {
  BARBER: "Barber",
  ADMIN: "Admin",
  SYS_ADMIN: "SysAdmin",
};

export const USER_ROLE_LABELS = {
  Barber: "Barbero",
  Admin: "Administrador",
  SysAdmin: "Super administrador",
};

export const APPOINTMENT_STATUS = {
  SCHEDULED: "Scheduled",
  IN_PROGRESS: "InProgress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export const APPOINTMENT_STATUS_LABELS = {
  Scheduled: "Agendado",
  InProgress: "En curso",
  Completed: "Completado",
  Cancelled: "Cancelado",
};

// Color del badge de Bootstrap para cada estado (clase text-bg-<color>)
export const APPOINTMENT_STATUS_COLORS = {
  Scheduled: "info",
  InProgress: "warning",
  Completed: "success",
  Cancelled: "secondary",
};
