import "./PageHeader.css";

// Encabezado de cada vista. Los botones de acción llegan por children.
const PageHeader = ({ label, title, description, children }) => {
  return (
    <header className="page-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
      <div>
        {label && <p className="page-header__label">{label}</p>}
        <h1 className="page-header__title">{title}</h1>
        {description && <p className="page-header__description">{description}</p>}
      </div>

      {children}
    </header>
  );
};

export default PageHeader;
