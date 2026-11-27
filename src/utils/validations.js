// Validaciones de los formularios: mismas reglas que el back.
// Cada función recibe los valores del form y devuelve un objeto
// { campo: "mensaje" } solo con los campos que tienen error.

// true si el texto tiene solo dígitos (o está vacío)
export const isOnlyDigits = (text) =>
  !text.split("").some((char) => char < "0" || char > "9");

const CLIENT_NAME_MAX = 100;
const CLIENT_PHONE_MAX = 20;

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
    errors.phone = `El teléfono no puede superar los ${CLIENT_PHONE_MAX} dígitos.`;
  }

  return errors;
};
