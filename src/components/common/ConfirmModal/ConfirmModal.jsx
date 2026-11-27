import { useState } from "react";
import Modal from "../Modal/Modal";
import "./ConfirmModal.css";

// Confirmación para acciones que no se pueden deshacer (ej. eliminar).
// onConfirm puede ser async: mientras corre se deshabilitan los botones,
// y si falla se muestra errorMessage sin cerrar el modal.
const ConfirmModal = ({
  title,
  confirmText = "Eliminar",
  errorMessage = "No se pudo completar la acción. Intentá de nuevo.",
  onConfirm,
  onCancel,
  children,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConfirm = async () => {
    setLoading(true);
    setError("");

    try {
      await onConfirm();
    } catch {
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <Modal label="Confirmar acción" title={title} onClose={onCancel}>
      <p className="confirm-modal__message">{children}</p>

      {error && <div className="alert alert-danger mb-0" role="alert">{error}</div>}

      <div className="d-flex justify-content-end gap-2 mt-4">
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </button>

        <button
          className="btn btn-outline-danger"
          type="button"
          onClick={handleConfirm}
          disabled={loading}
        >
          {loading && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          {confirmText}
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
