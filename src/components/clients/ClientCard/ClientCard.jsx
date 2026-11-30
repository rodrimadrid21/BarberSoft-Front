import { getInitials, getWhatsAppLink } from "../../../utils/format";
import "./ClientCard.css";

// Es una .card de Bootstrap con los estilos compartidos .item-card de index.css.
// En el celular los botones son solo íconos (el texto aparece desde md) para que la tarjeta sea baja.
// "Eliminar" solo se muestra si la vista pasa onDelete (el barbero no puede borrar clientes).
const ClientCard = ({ client, onEdit, onDelete }) => {
  const { name, phone } = client;

  return (
    <article className="card card-body item-card d-flex flex-row align-items-center justify-content-between gap-3">
      <div className="item-card__info d-flex align-items-center gap-3">
        <div className="item-card__avatar">{getInitials(name)}</div>

        <div className="item-card__info">
          <h3 className="item-card__title">{name}</h3>

          <p className="item-card__detail d-flex flex-wrap align-items-center gap-2 mb-0">
            <span className="text-nowrap">
              <i className="bi bi-telephone me-1" aria-hidden="true" />
              {phone}
            </span>
            <a
              className="client-card__whatsapp"
              href={getWhatsAppLink(phone)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escribir a ${name} por WhatsApp`}
              title="Escribir por WhatsApp"
            >
              <i className="bi bi-whatsapp" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>

      <div className="d-flex gap-2 flex-shrink-0">
        <button className="btn btn-sm btn-primary text-nowrap" type="button" aria-label="Editar" onClick={() => onEdit(client)}>
          <i className="bi bi-pencil" aria-hidden="true" />
          <span className="d-none d-md-inline ms-1">Editar</span>
        </button>

        {onDelete && (
          <button className="btn btn-sm btn-outline-danger text-nowrap" type="button" aria-label="Eliminar" onClick={() => onDelete(client)}>
            <i className="bi bi-trash" aria-hidden="true" />
            <span className="d-none d-md-inline ms-1">Eliminar</span>
          </button>
        )}
      </div>
    </article>
  );
};

export default ClientCard;
