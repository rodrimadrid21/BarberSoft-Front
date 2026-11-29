import { getInitials } from "../../../utils/format";

// Usa los estilos compartidos .item-card de index.css, por eso no tiene .css propio.
// "Eliminar" solo se muestra si la vista pasa onDelete (el barbero no puede borrar clientes).
const ClientCard = ({ client, onEdit, onDelete }) => {
  const { name, phone } = client;

  return (
    <article className="item-card d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-3">
        <div className="item-card__avatar">{getInitials(name)}</div>

        <div>
          <h3 className="item-card__title">{name}</h3>

          <p className="item-card__detail mb-0">
            <i className="bi bi-telephone me-1" aria-hidden="true" />
            {phone}
          </p>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-sm btn-primary flex-fill" type="button" onClick={() => onEdit(client)}>
          Editar
        </button>

        {onDelete && (
          <button className="btn btn-sm btn-outline-danger flex-fill" type="button" onClick={() => onDelete(client)}>
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
};

export default ClientCard;
