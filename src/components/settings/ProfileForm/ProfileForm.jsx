import useForm from "../../../hooks/useForm";
import useAuth from "../../../hooks/useAuth";
import { validateProfile } from "../../../utils/validations";

// Editar nombre y email propios. onSaved avisa a la vista para mostrar el mensaje de éxito.
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const ProfileForm = ({ onSaved }) => {
  const { user, updateProfile } = useAuth();

  const submitProfile = async (values) => {
    await updateProfile({ name: values.name.trim(), email: values.email.trim() });
    onSaved();
  };

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    { name: user.name, email: user.email },
    validateProfile,
    submitProfile
  );

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="form-label" htmlFor="profile-name">
          Nombre
        </label>
        <input
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          id="profile-name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="profile-email">
          Email
        </label>
        <input
          className={`form-control ${errors.email ? "is-invalid" : ""}`}
          id="profile-email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
        />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>

      {errors.general && (
        <div className="alert alert-danger mb-0" role="alert">
          {errors.general}
        </div>
      )}

      <div>
        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          Guardar cambios
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;
