// Validaciones de los formularios: mismas reglas que el back.
// Cada función recibe los valores del form y devuelve un objeto
// { campo: "mensaje" } solo con los campos que tienen error.

// Caracteres válidos en un teléfono: dígitos, "+", espacios y guiones (ej: +54 9 11 5555-1234)
const PHONE_SYMBOLS = ["+", " ", "-"];

export const isValidPhoneText = (text) =>
  !text
    .split("")
    .some((char) => (char < "0" || char > "9") && !PHONE_SYMBOLS.includes(char));

// Chequeo simple de formato: algo@algo.algo
export const isValidEmail = (email) => {
  const parts = email.split("@");

  if (parts.length !== 2) {
    return false;
  }

  const [user, domain] = parts;
  return user !== "" && domain.includes(".") && !domain.startsWith(".") && !domain.endsWith(".");
};

const CLIENT_NAME_MAX = 100;
const CLIENT_PHONE_MAX = 20;
const SERVICE_NAME_MAX = 150;
const USER_NAME_MAX = 100;
const USER_PASSWORD_MIN = 8;

export const validateClient = (values) => {
  const errors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();

  if (name === "") {
    errors.name = "Ingresá un nombre.";
  } else if (name.length > CLIENT_NAME_MAX) {
    errors.name = `El nombre no puede superar los ${CLIENT_NAME_MAX} caracteres.`;
  }

  if (phone === "") {
    errors.phone = "Ingresá un teléfono.";
  } else if (phone.length > CLIENT_PHONE_MAX) {
    errors.phone = `El teléfono no puede superar los ${CLIENT_PHONE_MAX} caracteres.`;
  }

  return errors;
};

export const validateService = (values) => {
  const errors = {};
  const name = values.name.trim();
  const duration = Number(values.durationInMinutes);
  const price = Number(values.price);

  if (name === "") {
    errors.name = "Ingresá un nombre.";
  } else if (name.length > SERVICE_NAME_MAX) {
    errors.name = `El nombre no puede superar los ${SERVICE_NAME_MAX} caracteres.`;
  }

  if (values.durationInMinutes === "" || !Number.isInteger(duration) || duration <= 0) {
    errors.durationInMinutes = "Ingresá los minutos (número entero mayor a 0).";
  }

  if (values.price === "" || price <= 0) {
    errors.price = "Ingresá un precio mayor a 0.";
  }

  return errors;
};

// En edición no se piden rol ni contraseña (el back no cambia el rol)
export const validateUser = (values, isEditing) => {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (name === "") {
    errors.name = "Ingresá un nombre.";
  } else if (name.length > USER_NAME_MAX) {
    errors.name = `El nombre no puede superar los ${USER_NAME_MAX} caracteres.`;
  }

  if (email === "") {
    errors.email = "Ingresá un email.";
  } else if (!isValidEmail(email)) {
    errors.email = "Ingresá un email válido (ej: juan@email.com).";
  }

  if (!isEditing && values.role === "") {
    errors.role = "Elegí un rol.";
  }

  if (!isEditing && values.password.length < USER_PASSWORD_MIN) {
    errors.password = `La contraseña debe tener al menos ${USER_PASSWORD_MIN} caracteres.`;
  }

  return errors;
};

// Perfil propio (Configuración)
export const validateProfile = (values) => {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (name === "") {
    errors.name = "Ingresá tu nombre.";
  } else if (name.length > USER_NAME_MAX) {
    errors.name = `El nombre no puede superar los ${USER_NAME_MAX} caracteres.`;
  }

  if (email === "") {
    errors.email = "Ingresá tu email.";
  } else if (!isValidEmail(email)) {
    errors.email = "Ingresá un email válido (ej: juan@email.com).";
  }

  return errors;
};

// Cambio de contraseña (Configuración)
export const validatePasswordChange = (values) => {
  const errors = {};

  if (values.currentPassword === "") {
    errors.currentPassword = "Ingresá tu contraseña actual.";
  }

  if (values.newPassword.length < USER_PASSWORD_MIN) {
    errors.newPassword = `La contraseña nueva debe tener al menos ${USER_PASSWORD_MIN} caracteres.`;
  }

  if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  return errors;
};

// needsBarber: true cuando agenda un Admin o SysAdmin (tienen que elegir el barbero)
export const validateAppointment = (values, needsBarber) => {
  const errors = {};

  if (values.clientId === "") {
    errors.clientId = "Elegí un cliente.";
  }

  if (values.serviceId === "") {
    errors.serviceId = "Elegí un servicio.";
  }

  if (needsBarber && values.userId === "") {
    errors.userId = "Elegí un barbero.";
  }

  if (values.date === "") {
    errors.date = "Elegí el día.";
  }

  // El back no acepta horarios pasados, ni al crear ni al reprogramar
  if (values.time === "") {
    errors.time = "Elegí la hora.";
  } else if (values.date !== "" && new Date(`${values.date}T${values.time}`) < new Date()) {
    errors.time = "El turno no puede ser en el pasado.";
  }

  return errors;
};
