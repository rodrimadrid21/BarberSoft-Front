import useForm from "../../../hooks/useForm";
import { validateUser } from "../../../utils/validations";
import { USER_ROLE, USER_ROLE_LABELS } from "../../../constants/enums";
import useAuth from "../../../hooks/useAuth";

// Alta y edición de usuarios (misma idea que ClientForm).
// Rol y contraseña solo se piden al crear: el back no cambia el rol.
// Un Admin solo puede crear barberos; un SysAdmin, cualquier rol.
// Solo usa clases de Bootstrap, por eso no tiene .css propio.
const UserForm = ({ user, onSubmit, onCancel }) => {
  const { isSysAdmin } = useAuth();
  const isEditing = Boolean(user);

  const roleOptions = isSysAdmin ? Object.keys(USER_ROLE_LABELS) : [USER_ROLE.BARBER];

  const initialValues = isEditing
    ? { name: user.name, email: user.email, password: "", role: user.role }
    : { name: "", email: "", password: "", role: isSysAdmin ? "" : USER_ROLE.BARBER };

  const submitUser = (values) => {
    const userData = { name: values.name.trim(), email: values.email.trim() };

    return onSubmit(
      isEditing ? userData : { ...userData, password: values.password, role: values.role }
    );
  };

  const { values, errors, saving, handleChange, handleSubmit } = useForm(
    initialValues,
    (formValues) => validateUser(formValues, isEditing),
    submitUser
  );

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit} noValidate>
      <div>
        <label className="form-label" htmlFor="user-name">
          Nombre
        </label>
        <input
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          id="user-name"
          name="name"
          type="text"
          placeholder="Ej: Juan Pérez"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>

      <div>
        <label className="form-label" htmlFor="user-email">
          Email
        </label>
        <input
          className={`form-control ${errors.email ? "is-invalid" : ""}`}
          id="user-email"
          name="email"
          type="email"
          placeholder="Ej: juan@email.com"
          value={values.email}
          onChange={handleChange}
        />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>

      {!isEditing && (
        <div>
          <label className="form-label" htmlFor="user-role">
            Rol
          </label>
          <select
            className={`form-select ${errors.role ? "is-invalid" : ""}`}
            id="user-role"
            name="role"
            value={values.role}
            onChange={handleChange}
          >
            <option value="" disabled>
              Elegí un rol
            </option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {USER_ROLE_LABELS[role]}
              </option>
            ))}
          </select>
          {errors.role && <div className="invalid-feedback">{errors.role}</div>}
        </div>
      )}

      {!isEditing && (
        <div>
          <label className="form-label" htmlFor="user-password">
            Contraseña
          </label>
          <input
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            id="user-password"
            name="password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
          />
          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
        </div>
      )}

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
          {isEditing ? "Guardar cambios" : "Crear usuario"}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
