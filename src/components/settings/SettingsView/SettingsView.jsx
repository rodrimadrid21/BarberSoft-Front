import { useState } from "react";
import useAuth from "../../../hooks/useAuth";
import { USER_ROLE_LABELS } from "../../../constants/enums";
import { getInitials } from "../../../utils/format";
import ProfileForm from "../ProfileForm/ProfileForm";
import PasswordForm from "../PasswordForm/PasswordForm";

// Vista de /configuration: datos de la cuenta propia.
// Usa los estilos compartidos de index.css, por eso no tiene .css propio.
const SettingsView = () => {
  const { user } = useAuth();

  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);
  // Cambiar la key vuelve a montar el formulario de contraseña con los campos vacíos
  const [passwordFormKey, setPasswordFormKey] = useState(0);

  const handlePasswordSaved = () => {
    setPasswordSaved(true);
    setPasswordFormKey(passwordFormKey + 1);
  };

  return (
    <main className="page">
      <div className="page__content">
        <header className="page-header">
          <p className="page-header__label">Sistema</p>
          <h1 className="page-header__title">Configuración</h1>
          <p className="page-header__description">Tus datos y la contraseña con la que ingresás.</p>
        </header>

        <div className="row g-4">
          <div className="col-lg-6">
            <section className="card card-body p-3 p-md-4 h-100">
              <p className="panel__label">Cuenta</p>
              <h2 className="panel__title mb-3">Mi perfil</h2>

              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="item-card__avatar">{getInitials(user.name)}</div>
                <div>
                  <strong>{user.name}</strong>
                  <p className="item-card__detail mb-0">{USER_ROLE_LABELS[user.role]}</p>
                </div>
              </div>

              {profileSaved && (
                <div className="alert alert-success py-2" role="status">
                  <i className="bi bi-check2-circle me-2" aria-hidden="true" />
                  Perfil actualizado.
                </div>
              )}

              <ProfileForm onSaved={() => setProfileSaved(true)} />
            </section>
          </div>

          <div className="col-lg-6">
            <section className="card card-body p-3 p-md-4 h-100">
              <p className="panel__label">Seguridad</p>
              <h2 className="panel__title mb-3">Cambiar contraseña</h2>

              {passwordSaved && (
                <div className="alert alert-success py-2" role="status">
                  <i className="bi bi-check2-circle me-2" aria-hidden="true" />
                  Contraseña actualizada.
                </div>
              )}

              <PasswordForm key={passwordFormKey} onSaved={handlePasswordSaved} />
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SettingsView;
