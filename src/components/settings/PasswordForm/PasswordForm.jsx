import useForm from "../../../hooks/useForm";
import useAuth from "../../../hooks/useAuth";
import { validatePasswordChange } from "../../../utils/validations";

const EMPTY_PASSWORDS = { currentPassword: "", newPassword: "", confirmPassword: "" };

// Cambiar la contraseña propia. Al terminar, la vista lo vuelve a montar (key)
// para que los campos queden vacíos, y muestra el mensaje de éxito.
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const PasswordForm = ({ onSaved }) => {
  const { changePassword } = useAuth();

  const submitPassword = async (values) => {
    await changePassword(values.currentPassword, values.newPassword);
    onSaved();
  };

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    EMPTY_PASSWORDS,
    validatePasswordChange,
    submitPassword
  );

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="form-label" htmlFor="password-current">
          Contraseña actual
        </label>
        <input
          className={`form-control ${errors.currentPassword ? "is-invalid" : ""}`}
          id="password-current"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          value={values.currentPassword}
          onChange={handleChange}
        />
        {errors.currentPassword && <div className="invalid-feedback">{errors.currentPassword}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="password-new">
          Contraseña nueva
        </label>
        <input
          className={`form-control ${errors.newPassword ? "is-invalid" : ""}`}
          id="password-new"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo 8 caracteres"
          value={values.newPassword}
          onChange={handleChange}
        />
        {errors.newPassword && <div className="invalid-feedback">{errors.newPassword}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="password-confirm">
          Repetí la contraseña nueva
        </label>
        <input
          className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
          id="password-confirm"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
      </div>

      {errors.general && (
        <div className="alert alert-danger mb-0" role="alert">
          {errors.general}
        </div>
      )}

      <div>
        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          Cambiar contraseña
        </button>
      </div>
    </form>
  );
};

export default PasswordForm;
