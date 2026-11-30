import useForm from "../../../hooks/useForm";
import { validateClient, isValidPhoneText } from "../../../utils/validations";

const EMPTY_CLIENT = { name: "", phone: "" };

// Sirve para alta y edición: si recibe "client" arranca con sus datos.
// Se monta cada vez que se abre el modal, así que el estado inicial
// sale de las props sin necesidad de un useEffect.
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const ClientForm = ({ client, onSubmit, onCancel }) => {
  const initialValues = client ? { name: client.name, phone: client.phone } : EMPTY_CLIENT;

  const submitClient = (values) =>
    onSubmit({ name: values.name.trim(), phone: values.phone.trim() });

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    initialValues,
    validateClient,
    submitClient
  );

  // El teléfono acepta números, "+", espacios y guiones
  const handlePhoneChange = (event) => {
    if (isValidPhoneText(event.target.value)) {
      handleChange(event);
    }
  };

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="form-label" htmlFor="client-name">
          Nombre
        </label>
        <input
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          id="client-name"
          name="name"
          type="text"
          placeholder="Ej: Juan Pérez"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="client-phone">
          Teléfono
        </label>
        <input
          className={`form-control ${errors.phone ? "is-invalid" : ""}`}
          id="client-phone"
          name="phone"
          type="tel"
          placeholder="Ej: +54 9 11 5555-1234"
          value={values.phone}
          onChange={handlePhoneChange}
        />
        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
      </div>

      {errors.general && (
        <div className="alert alert-danger mb-0" role="alert">
          {errors.general}
        </div>
      )}

      <div className="d-flex justify-content-end gap-2 mt-2">
        <button className="btn btn-outline-secondary" type="button" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          {client ? "Guardar cambios" : "Crear cliente"}
        </button>
      </div>
    </form>
  );
};

export default ClientForm;
