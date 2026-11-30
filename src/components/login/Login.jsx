import { useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import "./Login.css";

import loginImage from "../../assets/ImgBarberSoft0.png";

const Login = () => {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  // Inputs no controlados: se leen con useRef recién al enviar
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const rememberRef = useRef(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Si ya hay sesión, no tiene sentido mostrar el login
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    const email = emailRef.current.value.trim();
    const password = passwordRef.current.value;

    if (email === "" || password === "") {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (!emailRef.current.checkValidity()) {
      setError("Ingresá un correo electrónico válido.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await login(email, password, rememberRef.current.checked);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-presentation">
        <img
          className="login-presentation-image"
          src={loginImage}
          alt=""
        />

        <div className="login-presentation-overlay"></div>

        <div className="presentation-content">
          <h1>
            Cada corte.
            <br />
            Cada cliente.
            <br />
            <span>Bajo control.</span>
          </h1>

          <p>
            Gestioná tu equipo, conocé a tus clientes y administrá tus servicios
            desde un solo lugar.
          </p>

          <div className="presentation-features d-flex flex-wrap gap-2">
            <span>Agenda organizada</span>
            <span>Control de clientes</span>
            <span>Seguimiento de ganancias</span>
          </div>
        </div>
      </section>

      <section className="login-section">
        <div className="card card-body login-card">
          <div className="login-brand">
            <div className="login-brand-logo">
              B
            </div>

            <div>
              <p className="login-brand-name">
                BarberSoft
              </p>

              <span className="login-brand-description">
                Gestión de barbería
              </span>
            </div>
          </div>

          <div className="login-header">
            <h2>Bienvenido</h2>

            <p className="login-description">
              Ingresá tus datos para acceder al sistema.
            </p>
          </div>

          <form
            className="d-flex flex-column gap-3"
            onSubmit={handleSubmit}
            noValidate
          >
            <div>
              <label
                className="form-label"
                htmlFor="email"
              >
                Correo electrónico
              </label>

              <input
                ref={emailRef}
                className="form-control"
                id="email"
                name="email"
                type="email"
                placeholder="barbero@email.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label
                className="form-label"
                htmlFor="password"
              >
                Contraseña
              </label>

              <input
                ref={passwordRef}
                className="form-control"
                id="password"
                name="password"
                type="password"
                placeholder="Ingresá tu contraseña"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="alert alert-danger py-2 mb-0" role="alert">
                <i className="bi bi-exclamation-circle me-2" aria-hidden="true" />
                {error}
              </div>
            )}

            <div className="form-check">
              <input
                ref={rememberRef}
                className="form-check-input"
                id="remember"
                type="checkbox"
              />

              <label
                className="form-check-label"
                htmlFor="remember"
              >
                Recordar sesión
              </label>
            </div>

            <button
              className="btn btn-primary login-button"
              type="submit"
              disabled={loading}
            >
              {loading && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
              Ingresar
            </button>
          </form>

          <p className="login-footer">
            Sistema de gestión para barberías
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;