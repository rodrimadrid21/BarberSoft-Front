import "./DataState.css";

// Muestra cargando / error / vacío y, si está todo bien, el contenido (children).
const DataState = ({
  loading,
  error,
  isEmpty,
  emptyMessage = "No hay datos para mostrar.",
  children,
}) => {
  if (loading) {
    return (
      <div className="data-state">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger mb-0" role="alert">
        <i className="bi bi-exclamation-triangle me-2" aria-hidden="true" />
        No se pudieron cargar los datos. <small>({error})</small>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="data-state data-state--empty">
        <i className="bi bi-inbox data-state__icon" aria-hidden="true" />
        <p className="mb-0">{emptyMessage}</p>
      </div>
    );
  }

  return children;
};

export default DataState;
