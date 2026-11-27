import useForm from "../../../hooks/useForm";
import { validateService } from "../../../utils/validations";

const EMPTY_SERVICE = { name: "", durationInMinutes: "", price: "", isActive: true };

// Alta y edición de servicios (misma idea que ClientForm).
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const ServiceForm = ({ service, onSubmit, onCancel }) => {
  const initialValues = service
    ? {
        name: service.name,
        durationInMinutes: service.durationInMinutes,
        price: service.price,
        isActive: service.isActive,
      }
    : EMPTY_SERVICE;

  // Los inputs devuelven texto: se convierten a número antes de enviar
  const submitService = (values) =>
    onSubmit({
      name: values.name.trim(),
      durationInMinutes: Number(values.durationInMinutes),
      price: Number(values.price),
      isActive: values.isActive,
    });

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    initialValues,
    validateService,
    submitService
  );

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="form-label" htmlFor="service-name">
          Nombre
        </label>
        <input
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          id="service-name"
          name="name"
          type="text"
          placeholder="Ej: Corte clásico"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div className="row g-3">
        <div className="col-sm-6">
          <label className="form-label" htmlFor="service-duration">
            Duración (minutos)
          </label>
          <input
            className={`form-control ${errors.durationInMinutes ? "is-invalid" : ""}`}
            id="service-duration"
            name="durationInMinutes"
            type="number"
            min="1"
            step="1"
            placeholder="30"
            value={values.durationInMinutes}
            onChange={handleChange}
          />
          {errors.durationInMinutes && (
            <div className="invalid-feedback">{errors.durationInMinutes}</div>
          )}
        </div>

        <div className="col-sm-6">
          <label className="form-label" htmlFor="service-price">
            Precio
          </label>
          <input
            className={`form-control ${errors.price ? "is-invalid" : ""}`}
            id="service-price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="9000"
            value={values.price}
            onChange={handleChange}
          />
          {errors.price && <div className="invalid-feedback">{errors.price}</div>}
        </div>
      </div>

      <div className="form-check">
        <input
          className="form-check-input"
          id="service-active"
          name="isActive"
          type="checkbox"
          checked={values.isActive}
          onChange={handleChange}
        />
        <label className="form-check-label" htmlFor="service-active">
          Activo (se ofrece al crear turnos)
        </label>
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
          {service ? "Guardar cambios" : "Crear servicio"}
        </button>
      </div>
    </form>
  );
};

export default ServiceForm;
