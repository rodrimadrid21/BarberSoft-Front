import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import { USER_ROLE_LABELS } from "../../../constants/enums";
import "./Sidebar.css";

const LINKS = [
  { to: "/dashboard", icon: "bi-house-door", label: "Dashboard" },
  { to: "/agenda", icon: "bi-calendar3", label: "Agenda" },
  { to: "/clients", icon: "bi-person", label: "Clientes" },
  { to: "/users", icon: "bi-people", label: "Usuarios" },
  { to: "/services", icon: "bi-scissors", label: "Servicios" },
  { to: "/reports", icon: "bi-bar-chart", label: "Reportes" },
];

const getLinkClass = ({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link");

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">BS</div>

        <div>
          <h2>BarberSoft</h2>
          <p>Gestión de barbería</p>
        </div>
      </div>

      <nav className="sidebar-navigation">
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} className={getLinkClass}>
            <i className={`bi ${link.icon}`} aria-hidden="true"></i>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <strong>{user.name}</strong>
          <span>{USER_ROLE_LABELS[user.role]}</span>
        </div>

        <NavLink to="/configuration" className={getLinkClass}>
          <i className="bi bi-gear" aria-hidden="true"></i>
          <span>Configuración</span>
        </NavLink>

        <button className="sidebar-logout" type="button" onClick={handleLogout} aria-label="Cerrar sesión">
          <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
