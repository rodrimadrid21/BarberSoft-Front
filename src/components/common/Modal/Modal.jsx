import "./Modal.css";

// Modal de Bootstrap manejado con React: se ve mientras el padre lo renderiza.
// El contenido (formulario, mensaje, botones) llega por children.
const Modal = ({ label, title, onClose, children }) => {
  return (
    <div className="modal d-block app-modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header align-items-start">
            <div>
              {label && <p className="app-modal__label">{label}</p>}
              <h2 className="modal-title app-modal__title">{title}</h2>
            </div>

            <button
              className="btn-close btn-close-white"
              type="button"
              aria-label="Cerrar"
              onClick={onClose}
            />
          </div>

          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
