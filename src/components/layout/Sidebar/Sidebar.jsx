import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import { USER_ROLE_LABELS } from "../../../constants/enums";
import "./Sidebar.css";

// Escritorio: links agrupados por sección
const LINK_GROUPS = [
  {
    title: "Operativa",
    links: [
      { to: "/dashboard", icon: "bi-house-door", label: "Dashboard" },
      { to: "/agenda", icon: "bi-calendar3", label: "Agenda" },
      { to: "/reports", icon: "bi-bar-chart", label: "Reportes" },
    ],
  },
  {
    title: "Administración",
    links: [
      { to: "/clients", icon: "bi-person", label: "Clientes" },
      { to: "/services", icon: "bi-scissors", label: "Servicios" },
    ],
  },
  {
    title: "Sistema",
    links: [
      { to: "/users", icon: "bi-people", label: "Usuarios" },
      { to: "/configuration", icon: "bi-gear", label: "Configuración" },
    ],
  },
];

// Celular: barra de abajo con 3 íconos a cada lado del "+", así queda centrado
// (el tercero de la derecha es el botón de cerrar sesión)
const MOBILE_LINKS_START = [
  { to: "/dashboard", icon: "bi-house-door", label: "Inicio" },
  { to: "/agenda", icon: "bi-calendar3", label: "Agenda" },
  { to: "/clients", icon: "bi-person", label: "Clientes" },
];
const MOBILE_LINKS_END = [
  { to: "/services", icon: "bi-scissors", label: "Servicios" },
  { to: "/users", icon: "bi-people", label: "Usuarios" },
];

const getLinkClass = ({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link");

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const renderLink = (link) => (
    <NavLink key={link.to} to={link.to} className={getLinkClass}>
      <i className={`bi ${link.icon}`} aria-hidden="true"></i>
      <span>{link.label}</span>
    </NavLink>
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">BS</div>

        <div>
          <h2>BarberSoft</h2>
          <p>Gestión de barbería</p>
        </div>
      </div>

      {/* Escritorio */}
      <nav className="sidebar-navigation" aria-label="Navegación principal">
        {LINK_GROUPS.map((group) => (
          <div className="sidebar-group" key={group.title}>
            <p className="sidebar-group__title">{group.title}</p>
            {group.links.map(renderLink)}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <strong>{user.name}</strong>
          <span>{USER_ROLE_LABELS[user.role]}</span>
        </div>

        <button className="sidebar-logout" type="button" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
          <span>Cerrar sesión</span>
        </button>
      </div>

      {/* Celular */}
      <nav className="sidebar-mobile" aria-label="Navegación">
        {MOBILE_LINKS_START.map(renderLink)}

        {/* Abre la agenda con el formulario de nuevo turno (?nuevo=1) */}
        <Link to="/agenda?nuevo=1" className="sidebar-mobile__new" aria-label="Nuevo turno">
          <i className="bi bi-plus-lg" aria-hidden="true"></i>
        </Link>

        {MOBILE_LINKS_END.map(renderLink)}

        <button className="sidebar-logout" type="button" onClick={handleLogout} aria-label="Cerrar sesión">
          <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
