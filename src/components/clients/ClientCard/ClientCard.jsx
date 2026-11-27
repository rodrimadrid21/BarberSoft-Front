import { getInitials } from "../../../utils/format";
import "./ClientCard.css";

const ClientCard = ({ client, onEdit, onDelete }) => {
  const { name, phone } = client;

  return (
    <article className="client-card d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-3">
        <div className="client-card__avatar">{getInitials(name)}</div>

        <div>
          <h3 className="client-card__name mb-1">{name}</h3>

          <p className="client-card__phone mb-0">
            <i className="bi bi-telephone me-1" aria-hidden="true" />
            {phone}
          </p>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          className="btn btn-sm btn-primary flex-fill"
          type="button"
          onClick={() => onEdit(client)}
        >
          Editar
        </button>

        <button
          className="btn btn-sm btn-outline-danger flex-fill"
          type="button"
          onClick={() => onDelete(client)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
};

export default ClientCard;
